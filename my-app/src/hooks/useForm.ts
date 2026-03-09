import { useState, ChangeEvent, FormEvent } from "react";

// Define the types for form values and errors
interface FormValues {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}




export const useForm = (callback: () => void) => {
  const [values, setValues] = useState<FormValues>({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});

  // Handle input change
  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setValues({
      ...values,
      [name]: value,
    }); 
  };

  // Validate form fields
  const validate = () => {
    const tempErrors: FormErrors = {};

    if (!values.name.trim()) tempErrors.name = "Name is required";
    if (!values.email.trim()) tempErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(values.email)) tempErrors.email = "Email is invalid";
    if (!values.message.trim()) tempErrors.message = "Message is required";

    setErrors(tempErrors);

    return Object.keys(tempErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (validate()) {
      callback(); // Call the parent callback on successful validation
      setValues({ name: "", email: "", message: "" }); // Reset form
    }
  };

  return { values, errors, handleChange, handleSubmit };
};