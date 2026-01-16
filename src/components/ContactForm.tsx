"use client";

import coursesData from "@/utils/coursesData";
import Button from "./Button";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";

type FormData = {
  name: string;
  phone: string;
  email?: string;
  course?: string;
  message: string;
};

const ContactForm = ({ setAlertMessage }: { setAlertMessage: React.Dispatch<React.SetStateAction<string>> }) => {
  const searchParams = useSearchParams();
  const courseParam = searchParams.get("course");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset
  } = useForm<FormData>({
    defaultValues: {
      course: courseParam || "not specified",
    },
  });

  const onSubmit = async (data: FormData) => {
    try {
      let res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/submitContactForm`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          phone: data.phone,
          email: data.email,
          interestedCourse: data.course,
          message: data.message,
        }),
      });

      let reponse: { success: boolean, message: string } = await res.json();
      console.log(reponse)

      if (!reponse.success) {
        return setAlertMessage(reponse.message)
      }

      setAlertMessage('Form has submitted successfully!');
      reset();

    } catch (error) {
      if (error instanceof Error) {
        setAlertMessage(error.message);
      } else {
        setAlertMessage("Unknown error");
      }

    }
  };

  return (
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="rtlAnimate text-sm flex flex-col gap-3 p-6 text-(--color-secondary)
                 bg-(--color-accent) rounded-2xl border-2 border-(--color-secondary)
                 max-w-110 w-full"
      >
        {/* Name */}
        <input
          {...register("name", {
            required: "Name is required",
            minLength: { value: 2, message: "Name must be at least 2 characters" },
          })}
          className="border border-(--color-secondary) p-2 bg-(--color-primary)"
          placeholder="Enter your name"
          disabled={isSubmitting}
        />
        {errors.name && <p className="text-red-600">{errors.name.message}</p>}

        {/* Phone */}
        <input
          {...register("phone", {
            required: "Phone number is required",
            minLength: { value: 8, message: "Invalid phone number" },
          })}
          className="border border-(--color-secondary) p-2 bg-(--color-primary)"
          placeholder="Enter your phone"
          disabled={isSubmitting}
        />
        {errors.phone && <p className="text-red-600">{errors.phone.message}</p>}

        {/* Email */}
        <input
          {...register("email", {
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Invalid email address",
            },
          })}
          className="border border-(--color-secondary) p-2 bg-(--color-primary)"
          placeholder="Enter your email (Optional)"
          disabled={isSubmitting}

        />
        {errors.email && <p className="text-red-600">{errors.email.message}</p>}

        {/* Course */}
        <select
          {...register("course")}
          className="border border-(--color-secondary) p-2 bg-(--color-primary)"
          disabled={isSubmitting}

        >
          <option value="not specified">
            Select your interested course (Optional)
          </option>
          {coursesData.map((c) => (
            <option key={c.id} value={c.id}>
              {c.title}
            </option>
          ))}
        </select>

        {/* Message */}
        <textarea
          {...register("message", {
            required: "Message is required",
            minLength: { value: 10, message: "Message must be at least 10 characters" },
          })}
          placeholder="Enter your message"
          className="border border-(--color-secondary) p-2 bg-(--color-primary) min-h-30"
          disabled={isSubmitting}

        />
        {errors.message && (
          <p className="text-red-600">{errors.message.message}</p>
        )}

        <Button loading={isSubmitting}>
          Submit
        </Button>
      </form>
  );
};

export default ContactForm;
