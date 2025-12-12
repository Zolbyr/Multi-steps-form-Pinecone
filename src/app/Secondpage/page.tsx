"use client";
import * as z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { ChevronRight, ChevronLeft } from "lucide-react";

const formSchema = z
  .object({
    MyEmail: z.string().email("Invalid email"),
    MyPhonenumber: z
      .string()
      .min(8, "Must be 8 digits")
      .max(8, "Must be 8 digits"),
    Password: z.string().min(5).max(20),
    ConfirmPassword: z.string().min(5).max(20),
  })
  .refine((data) => data.Password === data.ConfirmPassword, {
    message: "Passwords do not match",
    path: ["ConfirmPassword"],
  });

type formSchemaType = z.infer<typeof formSchema>;

export default function Home() {
  const form = useForm<formSchemaType>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      MyEmail: "",
      MyPhonenumber: "",
      Password: "",
      ConfirmPassword: "",
    },
  });

  const router = useRouter();

  const handleSubmit = (values: formSchemaType) => {
    console.log({ values });
    router.push("/Thirdpage");
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <div className="w-[480px] h-[655px]">
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="max-w-md w-full flex flex-col gap-4"
          >
            <img
              src="pineconelogo.png"
              alt="logo"
              className="h-[60px] w-[60px] object-cover rounded-xl"
            />
            <h1 className="text-3xl font-bold">Join us!😎</h1>
            <p>Please provide all current information accurately</p>

            <FormField
              control={form.control}
              name="MyEmail"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email*</FormLabel>
                  <FormControl>
                    <Input placeholder="Email" type="email" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="MyPhonenumber"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone number*</FormLabel>
                  <FormControl>
                    <Input placeholder="Phone number" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="Password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input placeholder="Password" type="password" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="ConfirmPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Confirm Password</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Confirm Password"
                      type="password"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex justify-between items-center mt-10">
              <Button
                type="button"
                onClick={() => router.back()}
                className="w-28 bg-black text-white"
              >
                <ChevronLeft />
                Back
              </Button>

              <Button type="submit" className="w-full ml-4">
                Continue 2/3
                <ChevronRight />
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </main>
  );
}
