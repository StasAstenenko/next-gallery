import { ImageUrl } from '@/types/imageTypes';
import axios from 'axios';

interface ImgbbResponse {
  id: string;
  data: ImageUrl;
  success: boolean;
}

export const uploadImageToImgbb = async (
  file: File,
  apiKey: string | null
): Promise<ImgbbResponse> => {
  const formData = new FormData();
  formData.append('image', file);

  const { data } = await axios.post<ImgbbResponse>(
    `https://api.imgbb.com/1/upload?key=${apiKey}`,
    formData
  );

  if (!data.data.url) {
    throw new Error('Помилка при завантаженні на ImgBB');
  }

  return data;
};
