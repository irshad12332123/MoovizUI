import MovieCart from "@/components/MovieCart";
import SearchBar from "@/components/SearchBar";
import TrendingCart from "@/components/TrendingCart";
import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import { fetchMovies } from "@/services/api";
import { getTrendingMovies } from "@/services/appwrite";
import useFetch from "@/services/useFetch";
// import { Text } from "@react-navigation/elements";
import { useRouter } from "expo-router";
import { ActivityIndicator, FlatList, Image, ScrollView, Text, View } from "react-native";

export default function Index() {
  const Router = useRouter();

  const {
    data: trendingMovies,
    loading: trendingLoading,
    error: trendingError,
  } = useFetch(() => getTrendingMovies());

  const { data: Movies,
     loading: moviesLoading,
      error: moviesError,
     } = useFetch(() => fetchMovies({query : ''}));

  return (
<View className="bg-primary flex-1">
  <Image source={images.bg} className="absolute w-full z-0"></Image>
  <ScrollView className="flex-1 px-5" showsVerticalScrollIndicator={false} contentContainerStyle={{
    minHeight: "100%", paddingBottom: 10
  }}>
    <Image source={icons.logo} className="w-12 h-10 mt-20 mb-4 mx-auto"></Image>
{
  moviesLoading || trendingLoading? (
    <ActivityIndicator 
      size="large" 
      color="#0000ff" 
      className="mt-10 self-center" 
    />
  ) : moviesError || moviesError ? (
    <Text>Error: {moviesError?.message || trendingError?.message}</Text>
  ) :  <View className="flex-1 mt-5 ">
      <SearchBar onPress={()=>{Router.push('/Search')}} placeholder='Search for movies'/>
   { // Trending Movies Section}
}
        {
        trendingMovies && trendingMovies.length > 0 ? (
          <View className="mt-10">
            <Text className=" text-lg font-bold mb-2">Trending Movies</Text>
            <FlatList 
              data={trendingMovies}
              renderItem={({item, index}) => (
             <TrendingCart movie={item} index={index}/>
              )} 
              // keyExtractor={(item) => item.id.toString()}
              horizontal
              ItemSeparatorComponent={() => <View className="w-4" />}
              showsHorizontalScrollIndicator={false}

            />
          </View>
        ) : (
          <Text className="text-white text-center mt-5">No trending movies found</Text>
        )
        }
        <>
        <Text className="text-white text-lg font-bold mt-5 mb-2"> Latest Movies</Text>

  <FlatList 
  data={Movies}
  renderItem={({item}) => (
    <MovieCart 
    {...item}
    />
  )}
  keyExtractor={(item) => item.id.toString()}
  numColumns={3}
  columnWrapperStyle={{
    justifyContent: 'flex-start',
    gap: 20,
    paddingRight: 5,
    marginBottom: 10,
  }}
  className="mt-2 pb-32"
  scrollEnabled={false}
  />
        </>
    </View>
}

  </ScrollView>
</View>
 
  );
}
