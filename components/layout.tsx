
"use client"

import { useState } from "react";
import { AppSidebar } from "./app-sidebar";
import { SidebarProvider, SidebarTrigger } from "./ui/sidebar";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export const Base: React.FC<BaseProps> = ({children, title, icon}) => {
    const [option, setOption] = useState(0);
    const { setTheme } = useTheme()
    
    return (
        <SidebarProvider>
          <AppSidebar option={option} setOption={setOption} />
          <main className="bg-background w-full h-full text-primary">
            <SidebarTrigger className="fixed" />
            <div className="flex min-h-screen items-center justify-center bg-background font-sans dark:bg-black">
                <main className="flex min-h-screen w-full max-w-6xl flex-col justify-between items-center gap-4 p-5 py-7 lg:p-2 lg:py-2 bg-background dark:bg-black sm:items-start">
                    <div className="flex justify-between p-4 px-6 py-6 rounded-md shadow-sm w-full bg-background-secondary items-center gap-2">
                        <div className="flex flex-row gap-2 items-center">
                            {icon}
                            <h2 className="font-medium text-[23px] uppercase">{title}</h2>
                        </div>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="outline" size="icon">
                                    <Sun className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
                                    <Moon className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
                                    <span className="sr-only">Toggle theme</span>
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={() => setTheme("light")}>
                                    Claro
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => setTheme("dark")}>
                                    Escuro
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => setTheme("system")}>
                                    Sistema
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                    {children}
                    <div className="flex flexf-row w-full justify-center">
                        <span className="text-acent text-center text-[14px]">© concrem | 2026</span>
                    </div>
                </main>
            </div>
          </main>
        </SidebarProvider>
    );
}