import React, { useMemo, useCallback, forwardRef } from 'react';
import { View, Text, TouchableOpacity, FlatList } from 'react-native';
import { BottomSheetBackdrop, BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import tw from '../theme/tailwind';
import { Patient } from '../data/dummy';
import { SvgXml } from 'react-native-svg';
import { calenderIcon } from '../utils/SvgIcons';

interface Props {
  patient?: Patient | null;
  onClose: () => void;
}

const ConsultationSheet = forwardRef<BottomSheetModal, Props>(({ patient, onClose }, sheetRef) => {
  const snapPoints = useMemo(() => ['60%', '80%'], []);

  const renderNote = useCallback(({ item }: any) => {
    return (
      <View style={tw`bg-white rounded-xl p-4 mb-3`}>
        <Text style={tw`text-[#0F172A]`}>{item.title}</Text>
        <Text style={tw`text-[#64748B] mt-2`}>{item.content}</Text>
        <View style={tw`flex-row items-center gap-[5px] mt-3`}>
          <SvgXml xml={calenderIcon} />
          <Text style={tw`text-[#94A3B8]`}>{item.date}</Text>
        </View>
        <TouchableOpacity style={tw`mt-3 border border-[#4CCBC6] rounded-full p-2 items-center`}>
          <Text style={tw`text-[#20BEB8] font-medium`}>View Full Note</Text>
        </TouchableOpacity>
      </View>
    );
  }, []);

  return (
    <BottomSheetModal
      ref={sheetRef}
      snapPoints={snapPoints}
      backdropComponent={(props) => (
        <BottomSheetBackdrop
          {...props}
          opacity={0.35}
          pressBehavior="close"
          appearsOnIndex={0}
          disappearsOnIndex={-1}
          onPress={onClose}
        />
      )}
      handleIndicatorStyle={{
        backgroundColor: '#CBD5E1',
      }}
      handleStyle={{
        backgroundColor: '#F8FAFC',
        borderRadius: 12,
      }}
    >
      <BottomSheetView style={tw`px-4 bg-[#F8FAFC]`}>
        <Text style={tw`text-center font-medium text-[#0F172A] text-[16px] pt-[10px]`}>
          Consultation notes
        </Text>
        <FlatList
          data={patient?.notes ?? []}
          renderItem={renderNote}
          keyExtractor={(i) => i.id}
          style={tw`mt-[30px]`}
        />
      </BottomSheetView>
    </BottomSheetModal>
  );
});

export default ConsultationSheet;
