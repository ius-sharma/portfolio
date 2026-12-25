import Image from "next/image";
import { Morph, Rise } from "./morph";

/** The Friday app, overlapped by the card she answers in. The card is what carries over to the project page. */
export function FridayPreview() {
  return (
    <div className="shot friday-preview">
      <div className="screen">
        <Image src="/work/friday-home.webp" alt="Friday app listening, with voice, screen and reel guard switched on" width={576} height={1440} sizes="260px" />
        <Morph part="shot" slug="friday">
          <Image src="/work/friday-card.webp" alt="Friday explaining a null pointer error in Hinglish" width={538} height={443} sizes="300px" />
        </Morph>
      </div>
    </div>
  );
}

export function FridayScreens() {
  return (
    <div className="friday-screens">
      <Rise>
        <Image src="/work/friday-home.webp" alt="Friday app listening, with voice, screen and reel guard switched on" width={576} height={1440} sizes="(min-width: 700px) 24vw, 60vw" preload />
      </Rise>
      <Morph part="shot" slug="friday">
        <Image src="/work/friday-card.webp" alt="Friday explaining a null pointer error in Hinglish" width={538} height={443} sizes="(min-width: 700px) 28vw, 70vw" loading="eager" />
      </Morph>
      <Rise>
        <Image src="/work/friday-widget.webp" alt="Friday home screen widget with the time, weather and a mic button" width={538} height={276} sizes="(min-width: 700px) 26vw, 60vw" loading="eager" />
      </Rise>
    </div>
  );
}
