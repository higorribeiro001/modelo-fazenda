"use client"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenuButton,
} from "@/components/ui/sidebar"
import { TagIcon, ChartNoAxesCombined, Warehouse, SquareArrowRightExit, Users, Wheat, ClipboardCheck, Weight, BookOpen, NotebookPen, Wallet } from "lucide-react"
import Farm from "./../public/images/fazenda.jpg"
import Image from "next/image"
import { usePathname, useRouter } from "next/navigation"
import { logout } from "@/services/auth"

export function AppSidebar({ option, setOption } : { option: number, setOption: (value: number) => void }) {
    const optionsMenu = [
        {
            id: 0,
            name: "Dashboard",
            icon: <ChartNoAxesCombined size={16} />,
            route: '/dashboard'
        },
        {
            id: 1,
            name: "Fazendas",
            icon: <Warehouse size={16} />,
            route: '/farm'
        },
        {
            id: 2,
            name: "Proprietários",
            icon: <Users size={16} />,
            route: '/owner'
        },
        {
            id: 3,
            name: "Brincos",
            icon: <TagIcon size={16} />,
            route: '/earring'
        },
        {
            id: 10,
            name: "Baixa de brincos",
            icon: <TagIcon size={16} />,
            route: '/earring-writeoff'
        },
        {
            id: 4,
            name: "Cochos",
            icon: <Wheat size={16} />,
            route: '/trough'
        },
        {
            id: 5,
            name: "Inspeção de Cochos",
            icon: <ClipboardCheck size={16} />,
            route: '/trough-inspection'
        },
        {
            id: 6,
            name: "Pesagens",
            icon: <Weight size={16} />,
            route: '/weighing'
        },
        {
            id: 7,
            name: "Plano de Contas",
            icon: <BookOpen size={16} />,
            route: '/chart-account'
        },
        {
            id: 8,
            name: "Receitas",
            icon: <Wallet size={16} />,
            route: '/revenues'
        },
        {
            id: 9,
            name: "Despesas",
            icon: <NotebookPen size={16} />,
            route: '/expense'
        }
    ];

    const route = useRouter();
    const pathname = usePathname()
    
    const nextRoute = (value: string, id: number) => {
        setOption(id);
        route.replace(value);
    }

    const handleLogout = () => {
        logout();
        route.replace("/");
    }
    
    return (
        <Sidebar className="bg-background [&>div]:bg-background text-primary">
            <SidebarHeader className="flex flex-row justify-rigth ">
                <Image src={Farm} alt="fazenda" width={70} height={70} className="px-3 py-2" style={{ height: 62, borderRadius: "50%", objectFit: "cover", }} />
                <h1 className="uppercase text-[36px]">Fazenda</h1>
            </SidebarHeader>
            <SidebarContent>
                {optionsMenu.map((value, index) => (
                    <button key={index} className={pathname == value.route ? "flex items-center gap-2 px-5 py-1 my-1 bg-accent hover:bg-background-secondary hover:cursor-pointer" : "flex items-center gap-2 px-5 py-1 my-1 hover:bg-accent hover:cursor-pointer"} onClick={() => nextRoute(value.route, value.id)}>{value.icon}{value.name}</button>
                ))}
            </SidebarContent>
            <SidebarFooter>
                <SidebarMenuButton className="flex items-center gap-2 px-5 py-2 my-1 hover:bg-accent" onClick={handleLogout}>
                    <SquareArrowRightExit />
                    Sair
                </SidebarMenuButton>
            </SidebarFooter>
        </Sidebar>
    );
}