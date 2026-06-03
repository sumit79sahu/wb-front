import {
  IconChevronDown,
  IconChevronUp,
  IconLayoutSidebarLeftCollapse,
  IconX,
} from "@tabler/icons-react";
import { Button, Drawer, Flex, Tooltip } from "antd";
import { Activity, Dispatch, SetStateAction, useState } from "react";
import logo from "@/public/logo.png";
import Image from "next/image";
import { MENU } from "@/constants/menu";
import { MENU_ICON } from "@/constants/menu-icon";
import React from "react";
import { redirect } from "next/navigation";
import AuthChecker from "@/utils/authchecker";
import { useAppSelector } from "@/lib/hook";

interface SubMenuItem {
  label: string;
  key: string;
  path: string;
  permission: string;
}

interface MenuItem {
  label: string;
  key: string;
  children?: SubMenuItem[];
  permissions: string[];
  path?: string;
}

const Sidebar = ({
  collapsed,
  expandFn,
  open,
  setOpen,
}: {
  collapsed: boolean;
  expandFn: () => void;
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
}) => {
  return (
    <>
      <div
        className={`border-r border-gray-300 hidden md:block h-[100svh] sticky bottom-0 top-0 transition-all duration-300 ease-in-out overflow-x-hidden ${
          collapsed ? "w-[80px] !min-w-[80px]" : "w-[250px] !min-w-[250px]"
        }`}
      >
        <Flex
          align="center"
          justify={collapsed ? "center" : "space-between"}
          className={`!py-[6.2px] ${
            collapsed ? "" : "!px-[20px]"
          } border-b border-gray-300 transition-all duration-300`}
        >
          <Image
            src={logo}
            alt="logo"
            width={60}
            height={60}
            className="!px-[5px] shrink-0"
          />
          <Activity mode={collapsed ? "hidden" : "visible"}>
            <Tooltip title="Collapse sidebar" placement="right">
              <Button
                onClick={expandFn}
                aria-label="Collapse sidebar"
                icon={
                  <IconLayoutSidebarLeftCollapse
                    size={22}
                    color="#0096FF"
                    className="!mt-[4px]"
                  />
                }
                className="!rounded-full !bg-[#136ae317] !p-[18px] !border-none focus-visible:ring-2 focus-visible:ring-[#0096FF] outline-none transition-all"
              />
            </Tooltip>
          </Activity>
        </Flex>
        <SidebarItem collapsed={collapsed} drawer={false} />
      </div>

      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        placement="left"
        closable={false}
        className="sidebar"
        title={
          <Flex align="center" justify="space-between">
            <Image
              src={logo}
              alt="logo"
              width={50}
              height={50}
              className="!px-[5px]"
            />
            <Button
              icon={<IconX className="mt-[5px]" size={22} color="#00033DCC" />}
              type="text"
              onClick={() => setOpen(false)}
              aria-label="Close sidebar"
              className="focus-visible:ring-2 focus-visible:ring-[#0096FF] outline-none transition-all"
            />
          </Flex>
        }
      >
        <SidebarItem collapsed={collapsed} drawer={true} />
      </Drawer>
    </>
  );
};

export default Sidebar;

const SidebarItem = ({
  collapsed,
  drawer = false,
}: {
  collapsed: boolean;
  drawer: boolean;
}) => {
  const [subMenu, setSubMenu] = useState<string | null>(null);
  const { user } = useAppSelector((store) => store.user);

  // Define a local interface for user to avoid implicit any/never types
  interface LocalUser {
    permissions?: string[];
  }

  return (
    <Flex className="!px-[10px] !py-[30px] " gap={2} vertical>
      {(MENU as MenuItem[]).map(({ label, key, children, permissions, path }) => {
        if (children && children.length) {
          return (
            <React.Fragment key={key}>
              {permissions.some((item) =>
                (user as LocalUser)?.permissions?.includes(item)
              ) ? (
                <React.Fragment>
                  <Tooltip
                    title={collapsed && !drawer ? label : ""}
                    placement="right"
                  >
                    <button
                      key={key}
                      aria-label={label}
                      onClick={() =>
                        setSubMenu((pre) => {
                          if (pre === label) return null;
                          return label;
                        })
                      }
                      className={`!flex items-center justify-between w-full text-[#00033DCC] gap-[10px] rounded-md text-sm font-medium hover:bg-[#136ae317] hover:text-[#0096FF] focus-visible:ring-2 focus-visible:ring-[#0096FF] outline-none transition-all ${
                        collapsed && !drawer
                          ? "justify-center"
                          : "pl-[13px] pr-[15px]"
                      } py-[10px]`}
                    >
                      <Flex gap={10} align="center" className="shrink-0">
                        <div className="shrink-0">
                          {MENU_ICON[label as keyof typeof MENU_ICON]}
                        </div>
                        <span
                          className={`whitespace-nowrap transition-opacity duration-300 ${
                            collapsed && !drawer
                              ? "opacity-0 w-0 overflow-hidden"
                              : "opacity-100"
                          }`}
                        >
                          {label}
                        </span>
                      </Flex>
                      {!collapsed || drawer ? (
                        subMenu === label ? (
                          <IconChevronUp
                            size={16}
                            className="mt-[2px] shrink-0"
                          />
                        ) : (
                          <IconChevronDown
                            size={16}
                            className="mt-[2px] shrink-0"
                          />
                        )
                      ) : null}
                    </button>
                  </Tooltip>
                  <Activity mode={subMenu === label ? "visible" : "hidden"}>
                    {collapsed && !drawer ? (
                      <div className="relative" key={key}>
                        <div className="absolute top-[-40px] left-full ml-5 px-[2px] py-[2px] w-36 bg-white rounded-md shadow-lg  font-medium  z-50">
                          {children.map(({ label, key, path, permission }) => (
                            <AuthChecker permission={permission} key={key}>
                              <button
                                className="w-full text-left px-3 py-[5px] text-sm hover:!bg-[#136ae317] rounded-md focus-visible:ring-2 focus-visible:ring-[#0096FF] outline-none transition-all"
                                onClick={() => redirect(path)}
                                aria-label={label}
                              >
                                {label}
                              </button>
                            </AuthChecker>
                          ))}
                        </div>
                      </div>
                    ) : (
                      children.map(({ label, key, path, permission }) => (
                        <AuthChecker key={key} permission={permission}>
                          <button
                            onClick={() => redirect(path)}
                            aria-label={label}
                            className={`!flex items-center w-full text-[#00033DCC] gap-[10px] rounded-md text-sm font-medium hover:bg-[#136ae317] hover:text-[#0096FF] focus-visible:ring-2 focus-visible:ring-[#0096FF] outline-none transition-all ${
                              collapsed && !drawer
                                ? "justify-center"
                                : "px-[40px]"
                            } py-[5px]`}
                          >
                            <div className="w-[10px] border-[1.5px] border-[#194F82] h-[10px] rounded-full bg-[#FFC10D] shrink-0"></div>
                            <span className="whitespace-nowrap">{label}</span>
                          </button>
                        </AuthChecker>
                      ))
                    )}
                  </Activity>
                </React.Fragment>
              ) : (
                <></>
              )}
            </React.Fragment>
          );
        }
        return (
          <AuthChecker key={label} permission={permissions}>
            <Tooltip title={collapsed && !drawer ? label : ""} placement="right">
              <button
                aria-label={label}
                className={`!flex items-center w-full text-[#00033DCC] gap-[10px] rounded-md text-sm font-medium hover:bg-[#136ae317] hover:text-[#0096FF] focus-visible:ring-2 focus-visible:ring-[#0096FF] outline-none transition-all ${
                  collapsed && !drawer ? "justify-center" : "px-[13px]"
                } py-[10px]`}
                onClick={() => redirect(path!)}
              >
                <div className="shrink-0">
                  {MENU_ICON[label as keyof typeof MENU_ICON]}
                </div>
                <span
                  className={`whitespace-nowrap transition-opacity duration-300 ${
                    collapsed && !drawer
                      ? "opacity-0 w-0 overflow-hidden"
                      : "opacity-100"
                  }`}
                >
                  {label}
                </span>
              </button>
            </Tooltip>
          </AuthChecker>
        );
      })}
    </Flex>
  );
};
