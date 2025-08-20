import { icons } from '@/constants/icons'
import React from 'react'
import { Image, StyleSheet, Text, View } from 'react-native'

const Saved = () => {
  return (
    <View className='bg-primary flex-1 px-10'>
      <View className='flex justify-center items-center flex-1 flex-col gap-5'>
        <Image source={icons.save} className='size-5' tintColor={'#fff'} />
        <Text className='text-white text-2xl font-bold'>Saved</Text>
      </View>
    </View>
  )
}

export default Saved

const styles = StyleSheet.create({})
