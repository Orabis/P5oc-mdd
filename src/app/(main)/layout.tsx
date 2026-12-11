import React from "react";
import NavbarLink from "@/components/NavBarLink/NavbarLink";
import Navbar from "@/components/NavBar/Navbar";

export default function MainLayout({ children }: { children: React.ReactNode }){
    return (
      <>
          <Navbar>
              <NavbarLink />
          </Navbar>
      {children}
    </>
  );
}
