import { supabase } from "./database.ts";
import { verifyToken } from "./auth_utils.ts";

export async function getUser(req: Request) {
  const authHeader = req.headers.get("Authorization");
  const token = authHeader?.replace("Bearer ", "");
  const decodedToken = verifyToken(token);

  if (!decodedToken || !decodedToken.userId) {
    return { user: null, error: "Unauthorized" };
  }

  const { data: users, error: userError } = await supabase
    .from("users")
    .select("id, email, prn, role, name, department, year, division, roll_no, phone, status, profile_photo, drive_folder_link")
    .eq("id", decodedToken.userId)
    .limit(1);

  if (userError || !users || users.length === 0) {
    return { user: null, error: "User not found" };
  }

  const user = users[0];
  return {
    user: {
      id: user.id,
      email: user.email,
      prn: user.prn,
      role: user.role,
      name: user.name,
      department: user.department,
      year: user.year,
      division: user.division,
      roll_no: user.roll_no,
      phone: user.phone,
      status: user.status,
      profile_photo: user.profile_photo,
      drive_folder_link: user.drive_folder_link,
    },
    error: null,
  };
}

export async function requireRole(
  req: Request,
  roles: string[],
) {
  const result = await getUser(req);

  if (!result.user) return result;

  const role = result.user.role;

  if (!roles.includes(role)) {
    return {
      user: null,
      error: "Forbidden",
    };
  }

  return result;
}
