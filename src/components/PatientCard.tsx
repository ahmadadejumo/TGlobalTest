import React, { useMemo } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  LayoutAnimation,
  Platform,
  UIManager,
} from 'react-native';
import tw from '../theme/tailwind';
import { Patient } from '../data/dummy';
import { usePatientsStore } from '../store/usePatientsStore';
import { SvgXml } from 'react-native-svg';
import {
  arrowDownIcon,
  arrowRightIcon,
  calenderIcon,
  clockIcon,
  emailIcon,
  phoneIcon,
} from '../utils/SvgIcons';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const PatientCard: React.FC<{ patient: Patient; onOpenNotes: (p: Patient) => void }> = ({
  patient,
  onOpenNotes,
}) => {
  const expandedId = usePatientsStore((s) => s.expandedId);
  const toggleExpand = usePatientsStore((s) => s.toggleExpand);
  const isExpanded = expandedId === patient.id;

  const handleToggle = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    toggleExpand(patient.id);
  };

  return (
    <View style={tw`bg-white rounded-xl p-4 mb-3 shadow-sm`}>
      <TouchableOpacity onPress={handleToggle} style={tw`flex-row items-center justify-between`}>
        <View style={tw`flex-row items-center`}>
          <Image source={{ uri: patient.avatarUrl }} style={tw`w-12 h-12 rounded-full mr-3`} />
          <View>
            <Text style={tw`text-[16px] text-[#0F172A] font-medium`}>{patient.name}</Text>
            <Text style={tw`text-[#64748B]`}>
              {patient.gender} • Age:{patient.age}
            </Text>
          </View>
        </View>
        <View style={tw`p-2`}>
          <SvgXml xml={isExpanded ? arrowDownIcon : arrowRightIcon} />
        </View>
      </TouchableOpacity>

      {isExpanded && (
        <View style={tw`mt-[15px]`}>
          <View style={tw`flex-row gap-[15px]`}>
            <View style={tw`bg-[#F2F5F8] rounded-[8px] p-3 flex-1`}>
              <View style={tw`flex-row items-center gap-[5px]`}>
                <SvgXml xml={calenderIcon} />
                <Text style={tw`text-[12px] text-[#475569]`}>Last appointment</Text>
              </View>

              <Text style={tw`mt-[10px] font-medium text-[#0F172A]`}>
                {patient.lastAppointment ?? '-'}
              </Text>
            </View>
            <View style={tw`bg-[#F2F5F8] rounded-[8px] p-3 flex-1`}>
              <View style={tw`flex-row items-center gap-[5px]`}>
                <SvgXml xml={clockIcon} />
                <Text style={tw`text-[12px] text-[#475569]`}>Upcoming</Text>
              </View>
              <Text style={tw`mt-[10px] font-medium text-[#0F172A]`}>
                {patient.upcoming ?? '-'}
              </Text>
            </View>
          </View>

          <View style={tw`mt-4`}>
            <Text style={tw`text-[#0F172A]`}>Contact Information</Text>
            <View style={tw`flex-row items-center gap-[8px] mt-[10px]`}>
              <SvgXml xml={phoneIcon} />
              <Text style={tw`text-[14px] text-[#475569]`}>{patient.phone ?? '-'}</Text>
            </View>

            <View style={tw`flex-row items-center gap-[8px] mt-[10px]`}>
              <SvgXml xml={emailIcon} />
              <Text style={tw`text-[14px] text-[#475569]`}>{patient.email ?? '-'}</Text>
            </View>

            <View style={tw`flex-row mt-4`}>
              <TouchableOpacity
                style={tw`border border-[#4CCBC6] flex-2 items-center rounded-[30px] py-2 mr-3`}
              >
                <Text style={tw`text-[#20BEB8] font-medium`}>View profile</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={tw`bg-[#20BEB8] rounded-[30px] items-center flex-3 py-2`}
                onPress={() => onOpenNotes(patient)}
              >
                <Text style={tw`text-[#fff] font-medium`}>Consultation Notes</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}
    </View>
  );
};

export default PatientCard;
