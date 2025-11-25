import Button from "@/app/components/button/Button";
import Image from "next/image";
import backgorundImage from "@/public/background-image.png";

const Mission = () => {
  return (
    <div className="my-9">
      <h2>This is a mission page</h2>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas, totam!
      </p>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima
        reiciendis illum ducimus, veritatis nesciunt quisquam in perspiciatis et
        dolores expedita, facere dolorem voluptates molestias omnis dolor!
        Beatae debitis libero dignissimos!
      </p>
      <div className="w-[300px] bg-white text-black px-3 py-2 rounded-lg">
        <Image
          placeholder="blur"
          src={backgorundImage}
          alt="background-image"
        />
        <h2>Md Rasel Mia</h2>
      </div>
      <Button />
    </div>
  );
};

export default Mission;
