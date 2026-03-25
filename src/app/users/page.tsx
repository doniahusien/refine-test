import UserList from "./UserList";
import { ListView } from "@/components/refine-ui/views/list-view";
import dataProvider from "@refinedev/simple-rest";

const API_URL = "https://api.fake-rest.refine.dev";

export default async function UsersPage({
  searchParams,
}: {
  searchParams: { current?: string; pageSize?: string };
}) {
  const current = Number(searchParams?.current) || 1;
  const pageSize = Number(searchParams?.pageSize) || 10;

  const { data, total } = await dataProvider(API_URL).getList({
    resource: "users",
    pagination: { currentPage: current, pageSize },
  });

  return (
    <ListView>
      <UserList initialData={data} total={total} />
    </ListView>
  );
}
