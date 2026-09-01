import Image from "next/image";
import Card from "@/components/card"

export default function Home() {
  return (
    <>
    <h1>Hello world !! </h1>

    <Card  title= '1st card' description='this is the 1st card' />
    <Card  title= '2nd card' description='this is the 2nd card' />
    <Card  title= '3rd card' description='this is the 3rd card' />

    </>
  );
}
