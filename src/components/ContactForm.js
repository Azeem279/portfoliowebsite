import { Box, Heading, Input, Textarea, Button, VStack } from "@chakra-ui/react";
import { useForm } from "react-hook-form";
import emailjs from "@emailjs/browser";

export default function ContactForm() {
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = (data) => {
    emailjs.send(
      "YOUR_SERVICE_ID",      // replace with your EmailJS service ID
      "YOUR_TEMPLATE_ID",     // replace with your EmailJS template ID
      data,
      "YOUR_PUBLIC_KEY"       // replace with your EmailJS public key
    )
    .then(() => {
      alert("Message sent successfully!");
      reset();
    }, (error) => {
      alert("Failed to send message: " + error.text);
    });
  };

  return (
    <Box maxW="600px" mx="auto" py={12} px={6}>
      <Heading mb={6} color="brand.500">Contact Me</Heading>

      <form onSubmit={handleSubmit(onSubmit)}>
        <VStack spacing={4} align="stretch">
          <Input
            placeholder="Your Name"
            {...register("name", { required: true })}
          />
          <Input
            type="email"
            placeholder="Your Email"
            {...register("email", { required: true })}
          />
          <Input
            placeholder="Subject"
            {...register("subject")}
          />
          <Textarea
            placeholder="Your Message"
            {...register("message", { required: true })}
            rows={6}
          />
          <Button type="submit" colorScheme="brand">
            Send Message
          </Button>
        </VStack>
      </form>
    </Box>
  );
}
