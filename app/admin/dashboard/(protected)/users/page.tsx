import type { Metadata } from "next";
import PageHeader from "@/components/admin/PageHeader";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { requireAdminPage } from "@/lib/auth";
import { formatDate } from "@/lib/format";
import { getAllUsers } from "@/lib/services/user.service";

export const metadata: Metadata = { title: "Users" };

export default async function UsersPage() {
  const me = await requireAdminPage();
  const users = await getAllUsers();
  return (
    <>
      <PageHeader
        title="Users"
        description="Everyone here can sign in and change the site."
      />
      <Card className="overflow-hidden rounded-2xl shadow-none">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead>User</TableHead>
              <TableHead className="hidden sm:table-cell">Joined</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((user) => (
              <TableRow key={user.id}>
                <TableCell>
                  <div className="flex items-center gap-4">
                    <span
                      aria-hidden="true"
                      className="grid size-10 shrink-0 place-items-center rounded-full bg-muted font-semibold"
                    >
                      {(user.name || user.email).charAt(0).toUpperCase()}
                    </span>
                    <div className="min-w-0">
                      <span className="flex items-center gap-2 font-medium">
                        {user.name}
                        {user.id === me.id && (
                          <Badge variant="outline">You</Badge>
                        )}
                      </span>
                      <span className="block break-all text-muted-foreground">
                        {user.email}
                      </span>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="hidden tabular-nums text-muted-foreground sm:table-cell">
                  {formatDate(user.createdAt)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </>
  );
}
