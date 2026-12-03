import { useState } from 'react';
import {
  clearRegisteredUsers,
  getRegisteredUsers,
  saveRegisteredUser,
} from '../services/userStorage';
import { validateRegistrationForm } from '../utils/validation';

const INITIAL_VALUES = {
  fullName: '',
  email: '',
  username: '',
  password: '',
  confirmPassword: '',
};

/**
 * Custom hook yang mengelola state, validasi, loading, dan penyimpanan LocalStorage
 * untuk halaman pendaftaran akun BookSales Registration.
 */
export function useRegistration() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [registeredUsers, setRegisteredUsers] = useState(() => getRegisteredUsers());
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleFieldChange = (fieldName, nextValue) => {
    const updatedValues = {
      ...values,
      [fieldName]: nextValue,
    };
    setValues(updatedValues);

    // Hapus pesan error pada field yang sedang diperbaiki oleh pengguna
    if (errors[fieldName] || (fieldName === 'password' && errors.confirmPassword)) {
      setErrors((prev) => {
        const nextErrors = { ...prev };
        delete nextErrors[fieldName];
        if (
          fieldName === 'password' &&
          updatedValues.confirmPassword &&
          updatedValues.confirmPassword === nextValue
        ) {
          delete nextErrors.confirmPassword;
        }
        return nextErrors;
      });
    }

    if (submitStatus?.type === 'error') {
      setSubmitStatus(null);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    const currentUsers = getRegisteredUsers();
    const { isValid, errors: validationErrors } = validateRegistrationForm(
      values,
      currentUsers
    );

    if (!isValid) {
      setErrors(validationErrors);
      setSubmitStatus({
        type: 'error',
        message: 'Mohon periksa kembali field yang ditandai sebelum melanjutkan pendaftaran.',
      });
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      await new Promise((resolve) => setTimeout(resolve, 260));
      const result = await saveRegisteredUser(values);

      if (!result.ok) {
        setErrors(result.errors);
        setSubmitStatus({
          type: 'error',
          message:
            result.errors.email ||
            result.errors.username ||
            result.errors.form ||
            'Registrasi tidak dapat diproses.',
        });
        return;
      }

      setRegisteredUsers(result.users);
      setValues(INITIAL_VALUES);
      setErrors({});
      setSubmitStatus({
        type: 'success',
        message: 'Registrasi berhasil. Akun baru telah disimpan ke penyimpanan lokal.',
        user: result.user,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClearSimulationData = () => {
    clearRegisteredUsers();
    setRegisteredUsers([]);
    setSubmitStatus(null);
  };

  return {
    values,
    errors,
    isSubmitting,
    registeredUsers,
    submitStatus,
    handleFieldChange,
    handleSubmit,
    handleClearSimulationData,
  };
}
