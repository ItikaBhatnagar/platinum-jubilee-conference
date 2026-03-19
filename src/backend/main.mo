import Map "mo:core/Map";
import Time "mo:core/Time";
import Text "mo:core/Text";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import MixinAuthorization "authorization/MixinAuthorization";
import Authorization "authorization/access-control";
import MixinStorage "blob-storage/Mixin";
import Storage "blob-storage/Storage";
import Principal "mo:core/Principal";

actor {
  include MixinStorage();

  // Registration Types & Ordering
  type Registration = {
    id : Text;
    name : Text;
    email : Text;
    category : Text;
    abstractBlob : ?Storage.ExternalBlob;
    timestamp : Int;
  };

  module Registration {
    public func compare(r1 : Registration, r2 : Registration) : Order.Order {
      Text.compare(r1.id, r2.id);
    };
  };

  // User Profile Type
  public type UserProfile = {
    name : Text;
    email : Text;
  };

  // Persistent Storage
  let registrations = Map.empty<Text, Registration>();
  var nextRegistrationId = 1;
  let userProfiles = Map.empty<Principal, UserProfile>();

  // Mixins
  let accessControlState = Authorization.initState();
  include MixinAuthorization(accessControlState);

  // User Profile Management
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (Authorization.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not Authorization.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (Authorization.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Registration Logic
  public shared ({ caller }) func submitRegistration(
    name : Text,
    email : Text,
    category : Text,
    abstractBlob : ?Storage.ExternalBlob,
  ) : async Text {
    // Public endpoint - no authorization check needed (anyone including guests can register)
    let id = nextRegistrationId.toText();
    nextRegistrationId += 1;

    let registration : Registration = {
      id;
      name;
      email;
      category;
      abstractBlob;
      timestamp = Time.now();
    };

    registrations.add(id, registration);
    id;
  };

  public query ({ caller }) func getRegistrations() : async [Registration] {
    if (not Authorization.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Admins only");
    };
    registrations.values().toArray().sort();
  };

  public shared ({ caller }) func deleteRegistration(id : Text) : async () {
    if (not Authorization.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Admins only");
    };
    if (not registrations.containsKey(id)) {
      Runtime.trap("Registration not found");
    };
    registrations.remove(id);
  };

  public query ({ caller }) func getRegistrationCount() : async Nat {
    // Public endpoint - no authorization check needed
    registrations.size();
  };
};
