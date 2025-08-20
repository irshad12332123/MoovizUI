import { icons } from '@/constants/icons';
import { fetchMovieDetails } from '@/services/api';
import useFetch from '@/services/useFetch';
import { router, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { ActivityIndicator, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface MovieInfoProps{
  label: string;
  value?: string | number | null;
}
const MovieInfo = ({label, value}: MovieInfoProps)=>  (
  <View className='flex-col items-start justify-center mt-5 w-full'>
    <Text className='text-light-200 text-sm font-normal'>{label}:</Text>
    <Text 
      className='text-light-100 text-sm mt-2 text-left w-full leading-5'
      numberOfLines={0}
    >
      {value || 'N/A'}
    </Text>
  </View>
)



const MovieDetails = () => {

  const {id} = useLocalSearchParams();

  const {data: movie, loading} = useFetch(()=> fetchMovieDetails(id as string));

  if(loading) return <ActivityIndicator size={'large'} color='#0000ff' className='my-3 self-center' />

  return (
    <View className='bg-primary flex-1'>
      <ScrollView
      contentContainerStyle={{
          paddingBottom: 100,
        }}>
            <View>
              <Image 
                source={{ uri: `https://image.tmdb.org/t/p/w500${movie?.poster_path}` }} 
                className="w-full h-[540px]" 
                resizeMode="cover"
              />

              <View className='flex-col items-center justify-center mt-5 px-5'>
                <Text className='text-white font-bold text-xl'>{movie?.title}</Text>
              <View className='flex-row gap-x-1 mt-2 items-center'>
                  <Text className='text-light-200 font-bold text-sm'>{movie?.release_date?.split('-'[0])}</Text>
                  <Text className='text-light-200 font-bold text-sm'>{movie?.runtime}</Text>
              </View>
              <View className='flex-row gap-x-1 mt-2 items-center bg-dark-100 rounded-md px-2 py-1'>
            <Image source={icons.star} className='size-4'></Image>
            <Text className='text-white font-bold text-sm'>{Math.round(movie?.vote_average ?? 0)/10}</Text>
             <Text className='text-light-200 text-sm'>{movie?.vote_count} votes</Text>   
              </View>
              <MovieInfo label='Overview' value={movie?.overview} />
              <MovieInfo label='Genres' value={movie?.genres?.map((g)=> g.name).join(' - ') || 'N/A'} />
                
             <MovieInfo label='Budget' value={`$${movie?.budget/ 1000000} million`} /> 
  <MovieInfo label='Revenue' value={`$${Math.round(movie?.revenue/ 1000000).toFixed()} million`} /> 
   <MovieInfo label='Production Companies' value={movie?.production_companies?.map((c) => c.name).join(', ') || 'N/A'} />
              </View>
            </View>
      </ScrollView>
<TouchableOpacity className=' flex absolute left-0 right-0 bottom-5 flex-row mx-5 py-3.5 items-center bg-accent rounded-lg justify-center z-50' onPress={() => router.back()}>
  <Image 
    source={icons.arrow}
    className='rotate-180 size-5 mr-1 mt-0.5'
    tintColor='#fff'
    resizeMode='contain' />
    <Text className='text-base text-white font-bold '>Back</Text>  
</TouchableOpacity>
    </View>
  )
}

export default MovieDetails


const styles = StyleSheet.create({})