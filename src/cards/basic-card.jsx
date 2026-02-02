const BasicCard = () => {
  return (
    <div className="rounded-xl max-w-md max-h-md hover:shadow-2xl transition-all duration-200 break-inside-avoid mb-4">
      <div className="p-4 space-y-4">
        <h3 className="text-xl font-extrabold">Based on a True Story</h3>
        <p className="text-base">
          Until age 24 or so, I lived with my girlfriend in a 15,000-yen
          apartment in Yamagata. The people around us were kind and would give
          us fruits and vegetables. So while we didn’t have much, I think we ate
          a well-balanced diet.
        </p>
        <p className="text-base">
          Even though we were poor, we had a pet Japanese rice fish. I found it
          dead one summer. I went to toss its body into the trash like in
          Parasite, but my girlfriend said she wanted me to bury it, so off I
          went to the park, alone. I tried to bury it under this big tree, but
          the ground was too hard, my hands got all dirty, and I had no hole to
          show for my effort. Out of options, I figured I would pretend I had
          buried the fish and left it lying there on top of the ground. As I
          watched it for a little while, ants found the body and began trying to
          carry it away. I’m not sure what came over me, but in that moment,
          love for that pet fish welled within me for the first time. I brushed
          the ants away, and then I ate it.
        </p>
      </div>
    </div>
  );
};

export default BasicCard;
