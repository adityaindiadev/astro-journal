import { Picker } from '@react-native-picker/picker';
import { useContext } from 'react';
import { View } from 'react-native';
import { AppContext } from '../context/AppContext';
import { zodiacSigns } from "../utils/zodiacSigns";
const ZodiacDropdown = () => {
  const { selectedSign, setSelectedSign } = useContext(AppContext);

  return (
    <>
      <View style={{
        backgroundColor: '#2c2c3e',
        borderRadius: 10,
        marginBottom: 10,
      }}>
        <Picker
          selectedValue={selectedSign}
          onValueChange={(itemValue) => setSelectedSign(itemValue)}
        >
          {zodiacSigns.map((sign) => (
            <Picker.Item label={sign.toUpperCase()} value={sign} key={sign} />
          ))}
        </Picker>
      </View>
    </>
  );
};

export default ZodiacDropdown;
