import { Imagepath } from "@/types/filepath";

export interface ClubMember {
  club_id: string;
  first_name: string;
  middle_name: string | null;
  last_name: string;
  unique_identifier: string;
  email: string;
  password: string;
  user_name: string;
  image: string | null;
  gender: string;
  date_of_birth: Date;
  join_date: Date;
  member_type: string;
  mobile: string;
  phone: string | null;
  country_id: number;
  international_position: string | null;
  club_position: string | null;
  nickname: string | null;
  occupation: string | null;
  spouse_name: string | null;
  is_mfa_enabled: boolean;
  is_email_authentication_enabled: boolean;
  mfa_secret_code: string | null;
  mfa_authentication_image: string | null;
  email_verified_at: Date | null;
  is_login_verified: boolean;
  is_active: boolean;
}

export interface ClubMemberView extends ClubMember {
  id: number;
  full_name: string;
  gender_text: string;
  formmatted_date_of_birth: string;
  full_address: string | null;
  image_path: Imagepath | null;
}
