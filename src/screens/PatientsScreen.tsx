import React, { useState, useMemo, useRef, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Animated,
  Dimensions,
} from 'react-native';
import tw from '../theme/tailwind';
import { usePatientsStore } from '../store/usePatientsStore';
import PatientCard from '../components/PatientCard';
import ConsultationSheet from '../components/ConsultationSheet';
import { SvgXml } from 'react-native-svg';
import { searchIcon } from '../utils/SvgIcons';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { Patient } from '../data/dummy';

const { width } = Dimensions.get('window');

const TOP_TABS = ['All patients', 'Active', 'Pending', 'Past'];

export default function PatientsScreen() {
  const patients = usePatientsStore((s) => s.patients);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<any>(null);
  const [activeTab, setActiveTab] = useState(0);

  const horizontalPadding = 25;
  const availableWidth = width - horizontalPadding * 2;
  const tabWidth = availableWidth / TOP_TABS.length;
  const indicatorWidth = tabWidth;

  const indicatorX = useRef(new Animated.Value(0)).current;
  const sheetRef = useRef<BottomSheetModal>(null);

  useEffect(() => {
    const targetX = activeTab * tabWidth + (tabWidth - indicatorWidth) / 2;
    Animated.spring(indicatorX, {
      toValue: targetX,
      useNativeDriver: true,
      speed: 10,
      bounciness: 8,
    }).start();
  }, [activeTab, tabWidth, indicatorWidth, indicatorX]);

  const filtered = useMemo(() => {
    let list = patients;
    if (activeTab === 1) {
      list = patients.filter((p) => !!p.upcoming);
    } else if (activeTab === 2) {
      list = patients.filter((p) => !p.upcoming && !p.lastAppointment);
    } else if (activeTab === 3) {
      list = patients.filter((p) => !!p.lastAppointment && !p.upcoming);
    }
    if (!query) return list;
    return list.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()));
  }, [patients, query, activeTab]);

  const openNotes = useCallback((pt: Patient) => {
    setSelected(pt);
    sheetRef.current?.present();
  }, []);

  return (
    <View style={tw`flex-1 bg-[#F8FAFC]`}>
      <View style={tw`pt-[70px] android:pt-[75px] px-[25px]`}>
        <Text style={tw`text-[18px] text-[#0F172A] text-center font-medium`}>Patients</Text>

        {/* Top Tabs */}
        <View style={tw`mt-[30px]`}>
          <View style={{ flexDirection: 'row', width: availableWidth }}>
            {TOP_TABS.map((t, i) => {
              const active = i === activeTab;
              return (
                <TouchableOpacity
                  key={t}
                  style={{
                    width: tabWidth,
                    alignItems: 'center',
                    justifyContent: 'center',
                    paddingBottom: 5,
                  }}
                  activeOpacity={0.7}
                  onPress={() => setActiveTab(i)}
                >
                  <Text style={[{ fontSize: 14, color: active ? '#20BEB8' : '#64748B' }]}>{t}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <View
            style={{
              height: 2,
              backgroundColor: '#E6F5F2',
              marginTop: 6,
              borderRadius: 4,
              width: availableWidth,
            }}
          >
            <Animated.View
              style={{
                width: indicatorWidth,
                height: 2,
                backgroundColor: '#4CCBC6',
                transform: [{ translateX: indicatorX }],
                borderRadius: 4,
              }}
            />
          </View>

          <View
            style={tw`mt-[20p] flex-row items-center gap-[10px] h-[48px] bg-white border border-[#CBD5E1] rounded-lg px-[12px] flex-row items-center`}
          >
            <SvgXml xml={searchIcon} />
            <TextInput
              placeholder="Search by patient"
              placeholderTextColor={'#94A3B8'}
              value={query}
              onChangeText={setQuery}
              style={tw`flex-1`}
            />
          </View>
        </View>

        <ScrollView
          style={tw`mt-4`}
          contentContainerStyle={tw`pb-[200px]`}
          showsVerticalScrollIndicator={false}
        >
          {filtered.map((p) => (
            <PatientCard key={p.id} patient={p} onOpenNotes={() => openNotes(p)} />
          ))}
        </ScrollView>
      </View>

      <ConsultationSheet
        ref={sheetRef}
        patient={selected}
        onClose={() => sheetRef.current?.dismiss()}
      />
    </View>
  );
}
