import { images } from '@/constants/images';
import MaskedView from '@react-native-masked-view/masked-view';
import { Link } from 'expo-router';
import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
// import { Text } from '@react-navigation/elements';

const TrendingCart = ({movie: {movie_id, title, poster_url}, index}: TrendingCardProps) => {
  return (
    <Link href={`/movies/${movie_id}`} asChild>
        <TouchableOpacity className={`w-32 pl-5`}>
      <Image 
      source={{uri: poster_url}}
      className='w-32 h-48 rounded-lg'
      resizeMode='cover'
      />

      <View className='absolute bottom-3 -left-4 px-5  rounded-full'>
        <MaskedView maskElement={
          <Text className='text-white text-6xl font-bold'>
{index+1}
          </Text>
        }>
          <Image source={images.rankingGradient} className='size-14'
          resizeMode='cover' />
        </MaskedView>
      </View>

      <Text numberOfLines={1} className='text-white text-sm mt-2'>
        {title}
      </Text>
        </TouchableOpacity>
    </Link>
  )
}

export default TrendingCart