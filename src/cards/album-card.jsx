const AlbumCard = ({ imgPath, albumTitle, albumDesc }) => {
  return (
    <div className="rounded-xl max-w-md hover:shadow-2xl transition-all duration-200 break-inside-avoid mb-4">
      <div className="p-4 space-y-4">
        <div className="overflow-hidden">
          <img src={`${imgPath}`} />
        </div>
        <h3 className="text-lg font-extrabold">{albumTitle}</h3>
        <p className="text-base">{albumDesc}</p>
      </div>
    </div>
  );
};

export default AlbumCard;
