import { z } from 'zod';

export const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
export const ALLOWED_FILE_TYPES = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain'];

export const uploadSchema = z.object({
  file: z.custom<File>((val) => {
    if (!(val instanceof File)) {
      return false;
    }
    if (val.size > MAX_FILE_SIZE) {
      throw new Error('File size must be less than 5MB');
    }
    if (!ALLOWED_FILE_TYPES.includes(val.type) && !val.name.match(/\.(pdf|docx|doc|txt)$/i)) {
      throw new Error('File must be PDF, DOCX, or TXT');
    }
    return true;
  }),
  jobTitle: z.string().optional(),
  industry: z.string().optional(),
  yearsOfExperience: z.string().optional(),
  additionalContext: z.string().optional(),
});

export type UploadSchema = z.infer<typeof uploadSchema>;

