import { createClient } from "@/lib/supabase/server";
import { rawErr } from "./response";

export async function requireRoles(...roles: string[]) {
  const supabase = await createClient();

  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session)
    return {
      profile: null,
      response: rawErr("Unauthorized", 401),
    };

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("uid", session.user.id)
    .single();

  if (!profile || !roles.includes(profile.role))
    return { profile: null, response: rawErr("Forbidden", 403) };

  return { profile, response: null };
}
