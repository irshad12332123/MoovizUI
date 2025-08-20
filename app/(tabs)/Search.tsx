import MovieCart from '@/components/MovieCart'
import { icons } from '@/constants/icons'
import { images } from '@/constants/images'
import { fetchMovies } from '@/services/api'
import { updateSearchCount } from '@/services/appwrite'
import useFetch from '@/services/useFetch'
import { useEffect, useState } from 'react'
import { ActivityIndicator, FlatList, Image, StyleSheet, Text, View } from 'react-native'
import SearchBar from '../../components/SearchBar'

const Search = () => {
    const [searchQuery, setSearchQuery] = useState('')

  const { data: movies,
     loading: moviesLoading,
      error: moviesError,
      refetch: refetchMovies,
      reset
     } = useFetch(() => fetchMovies({query : searchQuery}), false);

   useEffect(() =>{
    const timeOutId = setTimeout( async() => {
      if(searchQuery.trim()){
        await refetchMovies();

      }else{
        reset();
      }
    }, 800);
    return () => clearTimeout(timeOutId);
   }, [searchQuery])

   useEffect(() => {
            if ( (movies?.length) > 0 && movies?.[0]) {
          // Update search count in Appwrite
          updateSearchCount(searchQuery, movies[0]);
        }
   }, [movies]);

   console.log('====================================');
   console.log('movies', movies);
   console.log('====================================');

  return (
    <View 
    className='flex-1 bg-primary'>
      <Image source={images.bg} className=" flex-1 absolute w-full z-0"
      resizeMode='cover' 
      />
      <FlatList data={movies} renderItem={({item}) => (
        <MovieCart {...item} />)}
        numColumns={3}
        keyExtractor={(item) => item.id.toString()}
        className='px-5'
        columnWrapperStyle={{
          justifyContent: 'center',  
          gap: 16,
          marginVertical: 16     
        }}

        contentContainerStyle={{
          paddingBottom: 100,
        }}
        ListHeaderComponent={
          <>
          <View className='w-full flex-row mt-20 items-center justify-center'>
            <Image source={icons.logo}></Image>
          </View>
          <View className='my-5'>
            <SearchBar 
            placeholder='Search movies' 
            value={searchQuery} 
            onChangeText={(text) => setSearchQuery(text)}
          />
          </View>

          { moviesLoading && 
        <ActivityIndicator size={'large'} color='#0000ff' className='my-3 self-center' /> 
   
        }

        { moviesError && 
        <Text className='text-red-500 px-5 my-3'>Error: {moviesError?.message}</Text>
        }

        { !moviesLoading && !moviesError && searchQuery.trim() &&  Array.isArray(movies) && movies.length > 0 && (
          <Text className='text-xl text-white font-bold'>Search results for {''}
           <Text className='text-accent'>{searchQuery}</Text>
          </Text>
        )}
          </>
        }
        ListEmptyComponent={
  !moviesLoading && !moviesError ? (
    <View className='mt-10 px-5'>
      <Text className='text-gray-500 text-center'>
        {searchQuery.trim() ? 'Movies not found' : 'Search for a movie'}
      </Text>
    </View>
  ) : null
}
        />

    </View>
  )
}

export default Search

const styles = StyleSheet.create({})