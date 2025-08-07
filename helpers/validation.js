export const maxFileSize =
  (size = 4000000, message = "Maksimal ukuran 4MB") =>
    (files) =>
      !files?.length > 0 || files[0]?.size < size || message;

export const maxMutliFileSize =
  (size = 4000000, message = "Terdapat file yang melebihi ukuran maksimal 4MB") =>
    (files) => {
      // return !files.length > 0 || files[0]?.size < size || message;
      if (files.length > 0) {
        for (const file of files) {
          return file.size > size ? message : null;
        }
      }
      return null;
    };

export const allowedFileType =
  (
    fileTypes = ["application/pdf", "image/jpg", "image/jpeg", "image/png"],
    message = "File harus berupa PDF, PNG, JPG, atau JPEG"
  ) =>
    (files) =>
      !files?.length > 0 || fileTypes.includes(files[0]?.type) || message;

export const isPhone = {
  minLength: {
    value: 9,
    message: "Jumlah angka minimal 9",
  },
  maxLength: {
    value: 20,
    message: "Jumlah angka maksimal 20",
  },
};
export const isName = {
  minLength: {
    value: 3,
    message: "Jumlah Karakter Minimal 3",
  },
  maxLength: {
    value: 50,
    message: "Jumlah Karakter Maksimal 50",
  },
};
export const isCompany = {
  minLength: {
    value: 3,
    message: "Jumlah Karakter Minimal 3",
  },
  maxLength: {
    value: 100,
    message: "Jumlah Karakter Maksimal 50",
  },
};
export const isNomor = {
  minLength: {
    value: 3,
    message: "Jumlah Nomor izin Minimal 3",
  },
  maxLength: {
    value: 20,
    message: "Jumlah Nomor Izin  Maksimal 20",
  },
};
export const isPassword = {
  minLength: {
    value: 8,
    message: "Minimal Password 8",
  },
  maxLength: {
    value: 20,
    message: "Maksimal Password 20",
  },
};


export const exactLength = (length, message) => ({
  minLength: { value: length, message },
  maxLength: { value: length, message },
});

export const pattern = {
  name: /^[A-Za-z ]+$/,
  npwp: /^[0][1-9][.]([\d]{3})[.]([\d]{3})[.][\d][-]([\d]{3})[.]([\d]{3})$/g,
  url: /https?:\/\/(www\.)?[0-9a-zA-Z()]+\.[a-zA-Z0-9()]{1,6}.*/,
  email: /^$|^.*@.*\..*$/,
  password: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/,
  phone: /^(\+62|62|0)8[1-9][0-9]{6,11}$/,
  age: /^(?:\D*\d){0,3}\D*$/,
  nib: /^\d{13}$/,
  character: /^(?:\D*\d){0,4}\D*$/,
  characters: /^(?:\D*\d){0,20}\D*$/,
  notaris: /^[A-Z0-9-]+\.AH\.02\.01\.TAHUN \d{4}$/,
};

export const isImageFile = (filename) => {
  const imageFormats = [".jpg", ".jpeg", ".png"];
  return imageFormats.find((format) => filename.toLowerCase().endsWith(format));
};
