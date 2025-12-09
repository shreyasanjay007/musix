export default function RecommendedPlaylists() {
  const recommendedPD = [
    {
      title: "Playlist of the Day",
      imgUrl: "https://github.com/shreyasanjay007.png",
      totalSongs: 69,
      playtime: "40hrs 50minutes",
    },
    {
      title: "Motivation",
      imgUrl: "https://github.com/sarthaksanjay.png",
      totalSongs: 108,
      playtime: "140hrs 50minutes",
    },
    {
      title: "KK songs",
      imgUrl:
        "https://res.cloudinary.com/dzdgpwtox/image/upload/w_450,c_scale,f_auto/v1654412177/final_designs/seller_design_384354/f_20220605065616.png",
      totalSongs: 50,
      playtime: "21hrs 50minutes",
    },
  ];

  return (
    <div className="h-48 w-full  flex items-center justify-between gap-2">
      {recommendedPD.map((item, idx) => {
        return <RecommendedPlaylist data={item} />;
      })}
    </div>
  );
}

function RecommendedPlaylist({
  data,
}: {
  data: {
    title: string;
    imgUrl: string;
    totalSongs: number;
    playtime: string;
  };
}) {
  return (
    <div className="h-44 w-1/3 rounded-lg bg-pink-800/50 p-2 flex flex-col justify-between items-center">
      <h1 className="text-lg text-white ">{data.title}</h1>
      <div className="h-[60%] w-full  flex items-center justify-center">
        <img
          className="h-full w-1/2 rounded-lg object-cover object-center"
          src={data.imgUrl}
        />
      </div>
      <span className="text-xs text-white/50  ">
        {data.totalSongs} songs. {data.playtime}
      </span>
    </div>
  );
}
