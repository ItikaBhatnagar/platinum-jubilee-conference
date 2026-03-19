import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useQueryClient } from "@tanstack/react-query";
import {
  ArrowLeft,
  Download,
  FileText,
  Loader2,
  LogIn,
  LogOut,
  ShieldAlert,
  Trash2,
  Users,
} from "lucide-react";
import { useState } from "react";
import type { NavigateFn } from "../App";
import type { Registration } from "../backend";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useDeleteRegistration,
  useGetRegistrationCount,
  useGetRegistrations,
  useIsCallerAdmin,
} from "../hooks/useQueries";

interface Props {
  navigate: NavigateFn;
}

function formatDate(timestamp: bigint): string {
  const ms = Number(timestamp / 1_000_000n);
  return new Date(ms).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function AdminPage({ navigate }: Props) {
  const { identity, login, clear, loginStatus } = useInternetIdentity();
  const queryClient = useQueryClient();
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const { data: isAdmin, isLoading: adminLoading } = useIsCallerAdmin();
  const { data: count } = useGetRegistrationCount();
  const { data: registrations, isLoading: regsLoading } = useGetRegistrations();
  const { mutateAsync: deleteReg } = useDeleteRegistration();

  const isAuthenticated = !!identity;
  const isLoggingIn = loginStatus === "logging-in";

  const handleLogout = async () => {
    await clear();
    queryClient.clear();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this registration? This action cannot be undone."))
      return;
    setDeletingId(id);
    try {
      await deleteReg(id);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-offwhite">
      {/* Header */}
      <header className="bg-navy-bg text-white px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-gold hover:text-white transition-colors text-sm"
            data-ocid="admin.back_button"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Site
          </button>
          <div className="h-4 w-px bg-white/20" />
          <span className="font-playfair text-lg font-semibold">
            Admin Dashboard
          </span>
        </div>

        <div className="flex items-center gap-3">
          {isAuthenticated && (
            <span className="text-sm text-white/60 hidden sm:block">
              {identity?.getPrincipal().toString().slice(0, 10)}…
            </span>
          )}
          {isAuthenticated ? (
            <Button
              variant="outline"
              size="sm"
              onClick={handleLogout}
              className="border-white/30 text-white hover:bg-white/10"
              data-ocid="admin.logout_button"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          ) : (
            <Button
              size="sm"
              onClick={login}
              disabled={isLoggingIn}
              className="bg-moss hover:bg-moss-light text-white"
              data-ocid="admin.login_button"
            >
              {isLoggingIn ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <LogIn className="w-4 h-4 mr-2" />
              )}
              {isLoggingIn ? "Logging in…" : "Login"}
            </Button>
          )}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-10">
        {/* Not logged in */}
        {!isAuthenticated && (
          <div
            className="flex flex-col items-center justify-center py-24 text-center"
            data-ocid="admin.login_state"
          >
            <div className="w-16 h-16 rounded-full bg-moss/10 flex items-center justify-center mb-6">
              <LogIn className="w-8 h-8 text-moss" />
            </div>
            <h2 className="font-playfair text-2xl font-bold text-foreground mb-3">
              Admin Access Required
            </h2>
            <p className="text-muted-foreground mb-8 max-w-md">
              Please log in with your Internet Identity to access the admin
              dashboard.
            </p>
            <Button
              onClick={login}
              disabled={isLoggingIn}
              className="bg-moss hover:bg-moss-light text-white px-8"
              data-ocid="admin.login_primary_button"
            >
              {isLoggingIn ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <LogIn className="w-4 h-4 mr-2" />
              )}
              {isLoggingIn ? "Logging in…" : "Login with Internet Identity"}
            </Button>
          </div>
        )}

        {/* Loading admin check */}
        {isAuthenticated && adminLoading && (
          <div
            className="flex items-center justify-center py-24"
            data-ocid="admin.loading_state"
          >
            <Loader2 className="w-8 h-8 animate-spin text-moss" />
            <span className="ml-3 text-muted-foreground">
              Verifying access…
            </span>
          </div>
        )}

        {/* Not admin */}
        {isAuthenticated && !adminLoading && !isAdmin && (
          <div
            className="flex flex-col items-center justify-center py-24 text-center"
            data-ocid="admin.error_state"
          >
            <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center mb-6">
              <ShieldAlert className="w-8 h-8 text-destructive" />
            </div>
            <h2 className="font-playfair text-2xl font-bold text-foreground mb-3">
              Access Denied
            </h2>
            <p className="text-muted-foreground max-w-md">
              Your account does not have administrator privileges. Please
              contact the conference organizers.
            </p>
          </div>
        )}

        {/* Admin dashboard */}
        {isAuthenticated && !adminLoading && isAdmin && (
          <div className="space-y-8">
            <div>
              <h1 className="font-playfair text-3xl font-bold text-foreground mb-1">
                Registrations Overview
              </h1>
              <p className="text-muted-foreground">
                Platinum Jubilee International Conference — Nov 2–4, 2026
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <Card className="shadow-card">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    Total Registrations
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div
                    className="text-4xl font-playfair font-bold text-moss"
                    data-ocid="admin.stats.card"
                  >
                    {count !== undefined ? count.toString() : "—"}
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-card">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    Abstracts Submitted
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-playfair font-bold text-moss">
                    {registrations
                      ? registrations.filter(
                          (r: Registration) => r.abstractBlob,
                        ).length
                      : "—"}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Table */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="font-playfair">
                  Registered Participants
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                {regsLoading ? (
                  <div
                    className="flex items-center justify-center py-12"
                    data-ocid="admin.table.loading_state"
                  >
                    <Loader2 className="w-6 h-6 animate-spin text-moss" />
                    <span className="ml-3 text-muted-foreground">
                      Loading registrations…
                    </span>
                  </div>
                ) : !registrations || registrations.length === 0 ? (
                  <div
                    className="text-center py-12 text-muted-foreground"
                    data-ocid="admin.table.empty_state"
                  >
                    <Users className="w-10 h-10 mx-auto mb-3 opacity-40" />
                    <p>No registrations yet.</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <Table data-ocid="admin.table">
                      <TableHeader>
                        <TableRow>
                          <TableHead>#</TableHead>
                          <TableHead>Name</TableHead>
                          <TableHead>Email</TableHead>
                          <TableHead>Category</TableHead>
                          <TableHead>Date</TableHead>
                          <TableHead>Abstract</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {registrations.map((reg: Registration, idx: number) => (
                          <TableRow
                            key={reg.id}
                            data-ocid={`admin.table.row.${idx + 1}`}
                          >
                            <TableCell className="text-muted-foreground text-sm">
                              {idx + 1}
                            </TableCell>
                            <TableCell className="font-medium">
                              {reg.name}
                            </TableCell>
                            <TableCell className="text-muted-foreground">
                              {reg.email}
                            </TableCell>
                            <TableCell>
                              <Badge variant="secondary" className="text-xs">
                                {reg.category}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-muted-foreground text-sm">
                              {formatDate(reg.timestamp)}
                            </TableCell>
                            <TableCell>
                              {reg.abstractBlob ? (
                                <a
                                  href={reg.abstractBlob.getDirectURL()}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex items-center gap-1 text-moss hover:text-moss-light text-sm transition-colors"
                                  data-ocid={`admin.table.download_button.${idx + 1}`}
                                >
                                  <Download className="w-3.5 h-3.5" />
                                  Download
                                </a>
                              ) : (
                                <span className="text-muted-foreground text-xs">
                                  None
                                </span>
                              )}
                            </TableCell>
                            <TableCell className="text-right">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleDelete(reg.id)}
                                disabled={deletingId === reg.id}
                                className="text-destructive hover:text-destructive hover:bg-destructive/10"
                                data-ocid={`admin.table.delete_button.${idx + 1}`}
                              >
                                {deletingId === reg.id ? (
                                  <Loader2 className="w-4 h-4 animate-spin" />
                                ) : (
                                  <Trash2 className="w-4 h-4" />
                                )}
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}
      </main>
    </div>
  );
}
