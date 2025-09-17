"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { User, UserRole } from "@/lib/types";
import { CreditCard, LogOut, Settings, User as UserIcon } from "lucide-react";
import { useState } from "react";

const mockUsers: Record<UserRole, User> = {
  scientist: {
    user_id: "user_1",
    name: "Dr. Evelyn Reed",
    email: "e.reed@ocean.org",
    role: "scientist",
    organization: "Oceanographic Institute",
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d",
  },
  policymaker: {
    user_id: "user_2",
    name: "John Miller",
    email: "j.miller@gov.org",
    role: "policymaker",
    organization: "Government Agency",
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026705d",
  },
  conservationist: {
    user_id: "user_3",
    name: "Aisha Khan",
    email: "a.khan@nature.org",
    role: "conservationist",
    organization: "Nature Conservancy",
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026706d",
  },
  admin: {
    user_id: "user_4",
    name: "Admin User",
    email: "admin@oceaninsights.dev",
    role: "admin",
    organization: "OceanInsights",
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026707d",
  },
};


export function UserNav() {
  const [currentUser, setCurrentUser] = useState<User>(mockUsers.scientist);

  const switchRole = (role: UserRole) => {
    setCurrentUser(mockUsers[role]);
  };

  const getInitials = (name: string) => {
    const names = name.split(' ');
    if (names.length > 1) {
      return `${names[0][0]}${names[names.length - 1][0]}`;
    }
    return name.substring(0, 2);
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-8 w-8 rounded-full">
          <Avatar className="h-9 w-9">
            <AvatarImage src={currentUser.avatar} alt={currentUser.name} />
            <AvatarFallback>{getInitials(currentUser.name)}</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">{currentUser.name}</p>
            <p className="text-xs leading-none text-muted-foreground">
              {currentUser.email}
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem>
            <UserIcon className="mr-2 h-4 w-4" />
            <span>Profile</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <CreditCard className="mr-2 h-4 w-4" />
            <span>Billing</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Settings className="mr-2 h-4 w-4" />
            <span>Settings</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
         <DropdownMenuLabel className="font-normal">
          <p className="text-xs leading-none text-muted-foreground">
              Switch Role
          </p>
        </DropdownMenuLabel>
        {(Object.keys(mockUsers) as UserRole[]).map((role) => (
          <DropdownMenuItem key={role} onClick={() => switchRole(role)} disabled={currentUser.role === role}>
            <span>{role.charAt(0).toUpperCase() + role.slice(1)}</span>
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <LogOut className="mr-2 h-4 w-4" />
          <span>Log out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
