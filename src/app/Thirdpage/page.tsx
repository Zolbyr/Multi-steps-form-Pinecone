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
import Image from "next/image";
import { ChevronRight, ImageIcon } from "lucide-react";

const formSchema = z.object({
  profileImage: z
    .any()
    .refine((file) => file instanceof File, "File оруулна уу."),
});

type formSchemaType = z.infer<typeof formSchema>;

export default function Home() {
  const form = useForm<formSchemaType>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      profileImage: undefined,
    },
  });

  const router = useRouter();

  const handleSubmit = (values: formSchemaType) => {
    console.log({ values });
    router.push("/Secondpage");
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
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
            name="profileImage"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Profile Image</FormLabel>

                <FormControl>
                  <div className="relative w-full h-40 rounded-xl bg-black flex items-center justify-center overflow-hidden">
                    <Input
                      type="file"
                      accept="image/*"
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) field.onChange(file);
                      }}
                    />
                    {field.value ? (
                      <Image
                        src={URL.createObjectURL(field.value)}
                        alt="Preview"
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex flex-col items-center gap-2 text-gray-300 z-10">
                        <ImageIcon size={40} />
                        <span>Add image</span>
                      </div>
                    )}
                  </div>
                </FormControl>

                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit" className="w-full mt-10">
            Continue 3/3
            <ChevronRight />
          </Button>
        </form>
      </Form>
    </main>
  );
}
