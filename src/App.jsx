import BasicCard from "./cards/basic-card";
import BasicCard2 from "./cards/basic-card2";
import AlbumCard from "./cards/album-card";

const App = () => {
  return (
    <>
      <div className="columns-1 sm:columns-2 md:columns-3 gap-4 p-4 items-start">
        <BasicCard />

        <AlbumCard
          imgPath={"/igor.jpg"}
          albumTitle={"IGOR"}
          albumDesc={
            "IGOR by Tyler, The Creator is a genre-blending album that explores love, jealousy, and emotional vulnerability through distorted synths, pitched vocals, and layered production. The project tells a loose narrative of obsession and heartbreak, balancing raw confession with bold, experimental sound design. Its cohesive aesthetic and emotional arc helped redefine Tyler’s artistic identity and earned widespread critical acclaim."
          }
        />

        <AlbumCard
          imgPath={"/blond.jpg"}
          albumTitle={"Blonde"}
          albumDesc={
            "Blonde by Frank Ocean is a deeply introspective album that explores memory, identity, and the complexity of love through minimal production, layered vocals, and emotionally raw storytelling. The project shifts between vulnerability and detachment, using sparse instrumentation and unconventional song structures to create an intimate, reflective atmosphere. Its subtle, nonlinear narrative and sonic experimentation have made it one of the most influential R&B albums of its generation."
          }
        />

        <AlbumCard
          imgPath={"/sleep.jpg"}
          albumTitle={"When We All Fall Asleep, Where Do We Go?"}
          albumDesc={
            "When We All Fall Asleep, Where Do We Go? by Billie Eilish is a dark, genre-blending pop album that explores fear, anxiety, and adolescence through whispery vocals, minimal production, and inventive sound design. The record balances eerie, unsettling atmospheres with catchy melodies, creating a sense of intimacy and unease. Its bold experimentation and personal lyricism helped define Billie’s unique artistic identity and made the album a cultural phenomenon."
          }
        />

        <AlbumCard
          imgPath={"/gnx.jpg"}
          albumTitle={"GNX"}
          albumDesc={
            "GNX is Kendrick Lamar’s sixth studio album, released as a surprise in November 2024 and named after the rare Buick GNX muscle car featured on the cover. The project blends sharp West Coast hip‑hop energy with introspective bars, top‑tier production from frequent collaborators like Jack Antonoff and Sounwave, and features from artists such as SZA. With chart‑topping singles like “Luther” and “TV Off,” GNX continues Lamar’s evolution while balancing lyrical depth with mainstream appeal, earning widespread acclaim and multiple Grammy wins."
          }
        />

        <AlbumCard
          imgPath={"/moneystore.jpg"}
          albumTitle={"The Money Store"}
          albumDesc={
            "The Money Store by Death Grips is a feral, experimental hip‑hop album that shakes off genre conventions with abrasive beats, industrial noise, and MC Ride’s intense vocal delivery. The trio’s sound is raw and confrontational, pairing chaotic production with themes of societal pressure and rebellion. Its unfiltered energy and boundary‑pushing aesthetics earned critical praise and helped define the band as one of the most audacious acts in underground music."
          }
        />

        <AlbumCard
          imgPath={"/0.jpg"}
          albumTitle={"0"}
          albumDesc={
            "0 by Ichiko Aoba is a hauntingly intimate contemporary folk album built around her breathy vocals, delicate classical guitar, and subtle ambient sounds. The eight‑track record strips back production to its bare essence, creating a serene, almost meditative sound world where every whispered phrase and fingerpicked note feels immediate and personal. Its minimal, warm textures and gentle pacing have earned 0 a devoted following as a quietly beautiful statement of Aoba’s artistry."
          }
        />

        <BasicCard2 />

        <AlbumCard
          imgPath={"/circles.jpg"}
          albumTitle={"Circles"}
          albumDesc={
            "Circles by Mac Miller is a reflective, genre-blending album that merges mellow hip-hop, soft rock, and jazz influences. Released posthumously, it showcases introspective lyrics about love, loss, and personal growth, paired with smooth, melodic production. The album’s warm instrumentation and heartfelt delivery make it a poignant and intimate final statement from the late artist."
          }
        />
      </div>
    </>
  );
};

export default App;
