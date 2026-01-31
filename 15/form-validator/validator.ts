// Định nghĩa kiểu cho rule validation
type ValidationRule = {
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  min?: number;
  pattern?: RegExp;
  match?: string;
  message?: string;
};

// Định nghĩa kiểu cho form data
type FormData1 = {
  [key: string]: string | undefined;
};

// Định nghĩa kiểu cho error object
type FormErrors = {
  [key: string]: string | undefined;
};

// Định nghĩa các rule validation
const validationRules: Record<string, ValidationRule> = {
  username: {
    required: true,
    minLength: 3,
    maxLength: 20,
    message: "Tên đăng nhập phải từ 3-20 ký tự"
  },
  email: {
    required: true,
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: "Email không hợp lệ"
  },
  age: {
    min: 18,
    message: "Bạn phải từ 18 tuổi trở lên"
  },
  password: {
    required: true,
    minLength: 6,
    message: "Mật khẩu phải có ít nhất 6 ký tự"
  },
  confirmPassword: {
    required: true,
    match: "password",
    message: "Mật khẩu không khớp"
  }
};

// Hàm validate chính
function validateForm(FormData1: FormData1): boolean {
  let isValid = true;
  const errors: FormErrors = {};

  // Kiểm tra từng trường
  for (const field in validationRules) {
    const rule = validationRules[field];
    const value = FormData1[field]?.trim();
    const errorElement = document.getElementById(`${field}Error`);
    
    // Reset error
    if (errorElement) {
      errorElement.textContent = '';
    }

    // Kiểm tra trường bắt buộc
    if (rule.required && !value) {
      errors[field] = rule.message || "Trường này là bắt buộc";
      isValid = false;
      continue;
    }

    // Kiểm tra độ dài tối thiểu
    if (rule.minLength && value && value.length < rule.minLength) {
      errors[field] = rule.message || `Phải có ít nhất ${rule.minLength} ký tự`;
      isValid = false;
    }

    // Kiểm tra độ dài tối đa
    if (rule.maxLength && value && value.length > rule.maxLength) {
      errors[field] = rule.message || `Không được vượt quá ${rule.maxLength} ký tự`;
      isValid = false;
    }

    // Kiểm tra pattern (regex)
    if (rule.pattern && value && !rule.pattern.test(value)) {
      errors[field] = rule.message || "Giá trị không hợp lệ";
      isValid = false;
    }

    // Kiểm tra giá trị tối thiểu (cho số)
    if (rule.min !== undefined && value && Number(value) < rule.min) {
      errors[field] = rule.message || `Giá trị tối thiểu là ${rule.min}`;
      isValid = false;
    }

    // Kiểm tra khớp mật khẩu
    if (rule.match && value !== FormData1[rule.match]) {
      errors[field] = rule.message || "Giá trị không khớp";
      isValid = false;
    }
  }

  // Hiển thị lỗi
  for (const field in errors) {
    const errorElement = document.getElementById(`${field}Error`);
    if (errorElement && errors[field]) {
      errorElement.textContent = errors[field];
    }
  }

  return isValid;
}

// Hàm xử lý sự kiện submit form
function handleSubmit(event: Event) {
  event.preventDefault();
  
  // Lấy dữ liệu form
  const FormData1: FormData1 = {
    username: (document.getElementById('username') as HTMLInputElement).value,
    email: (document.getElementById('email') as HTMLInputElement).value,
    age: (document.getElementById('age') as HTMLInputElement).value,
    password: (document.getElementById('password') as HTMLInputElement).value,
    confirmPassword: (document.getElementById('confirmPassword') as HTMLInputElement).value
  };

  // Validate form
  const isValid = validateForm(FormData1);

  if (isValid) {
    alert('Đăng ký thành công!');
    // Gửi dữ liệu đi hoặc xử lý tiếp
    console.log('Form data:', FormData1);
  }
}

// Gắn sự kiện khi DOM đã tải xong
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('registerForm');
  if (form) {
    form.addEventListener('submit', handleSubmit);
  }

  // Thêm sự kiện blur để validate khi rời khỏi trường
  document.querySelectorAll('input').forEach(input => {
    input.addEventListener('blur', function() {
      const FormData1: FormData1 = {
        [this.name]: (this as HTMLInputElement).value
      };
      validateForm(FormData1);
    });
  });
});