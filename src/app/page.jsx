
"use client";

import { useRouter } from "next/navigation";
import WelcomePage from "@/features/WelcomePage/WelcomePage";
import { useDemoRoleStore } from "@/stores/useDemoRoleStore";
import ProfileCard from "@/components/shared/profile/ProfileCard";

export default function Page() {
  const router = useRouter();
  const setRole = useDemoRoleStore((state)=> {
    return state.setRole;
  });

  function handleAdminSelect() {
    setRole("admin");
    router.push("/overview");
  }

  function handleMemberSelect() {
    setRole("member");
    router.push("/overview");
  }

  return (
    <>
    <WelcomePage
      onAdminSelect={handleAdminSelect}
      onMemberSelect={handleMemberSelect}
    />
      
    </>
  );
}
