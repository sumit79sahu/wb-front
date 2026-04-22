"use client";
import { useAppSelector } from "@/lib/hook";
import { JSX } from "react";

const AuthChecker = ({
  children,
  permission,
}: {
  children: JSX.Element;
  permission: string | string[];
}) => {
  const { user } = useAppSelector((store) => store.user);

  const hasPermission = Array.isArray(permission)
    ? permission.some(p => user?.permissions?.includes(p))
    : user?.permissions?.includes(permission);

  return (
    <>{user && hasPermission ? children : <></>}</>
  );
};

export default AuthChecker;
