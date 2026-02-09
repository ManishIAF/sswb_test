import { createMember as createMemberRepository, getExistedMemberByEmail } from "../../repositories/member.repository.js";
import { initializeMembership } from "../../repositories/membership.repository.js";
import AppError from "../../utils/appError.js";
// import { Multiple_PDF_File_Upload } from "./fileUploadService/PDF_File_Upload.service.js";

const registerMemberService = async (userData) => {

  const { contact_email } = userData;

  // check if member already exist
  const isMemberExist = await getExistedMemberByEmail(contact_email);

  if (isMemberExist) {
    throw new AppError(`registration already exist`, 409);
  }

  // // if user is new , proceed for member registration
  const newRegistration = await createMemberRepository({ ...userData });
  return newRegistration;
  // return uploadedDocs;
}

const InitializeMemberShipService = async (member_reg_id, options = {}) => {

  // set initial membership status 
  const initializedMembership = await initializeMembership(member_reg_id, { session: options.session })
  return initializedMembership

}

// become member after payment

export { registerMemberService, InitializeMemberShipService }