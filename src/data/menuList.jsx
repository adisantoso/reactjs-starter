// src/data/menuList.js
import { Home, Users } from "lucide-react";

export const menuList = [
  {
    to: "/",
    icon: Home,
    label: "Home",
  },
  {
    to: "/users",
    icon: Users,
    label: "Data Users",
    submenuItems: [
      { to: "/users", label: "User List" },
      { to: "/users/create", label: "Create User" },
    ],
  },
];
