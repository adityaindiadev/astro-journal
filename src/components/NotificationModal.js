import DateTimePicker from '@react-native-community/datetimepicker';
import * as Notifications from 'expo-notifications';
import { useState } from 'react';
import {
    Modal,
    Platform,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

const NotificationModal = ({ visible, onSuccess, onClose, journalText }) => {
    const [time, setTime] = useState(new Date());

    const onChange = (event, selectedTime) => {
        const currentTime = selectedTime || time;
        setTime(currentTime);
    };

    const scheduleNotification = async () => {
        const now = new Date();
        const selectedTime = new Date(
            now.getFullYear(),
            now.getMonth(),
            now.getDate(),
            time.getHours(),
            time.getMinutes()
        );

        await Notifications.scheduleNotificationAsync({
            content: {
                title: '📝 Journal Reminder',
                body: journalText.slice(0, 50) + '...',
                sound: true,
            },
            trigger: {
                type: Notifications.SchedulableTriggerInputTypes.DATE,
                date: selectedTime
            }
        });

        onSuccess();
    };

    return (
        <Modal transparent visible={visible} animationType="slide">
            <View style={styles.overlay}>
                <View style={styles.modal}>
                    <Text style={styles.title}>Select Time</Text>
                    {Platform.OS === 'android' || Platform.OS === 'ios' ? (
                        <DateTimePicker
                            value={time}
                            mode="time"
                            is24Hour={false}
                            display="default"
                            onChange={onChange}
                        />
                    ) : null}
                    <TouchableOpacity onPress={scheduleNotification} style={styles.btn}>
                        <Text style={styles.btnText}>📣 Remind Me To Journal</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={onClose} style={[styles.btn, styles.cancel]}>
                        <Text style={styles.btnText}>❌ Cancel</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
};

export default NotificationModal;

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        justifyContent: 'center',
        backgroundColor: '#000000aa',
        padding: 20,
    },
    modal: {
        backgroundColor: '#2c2c3e',
        borderRadius: 16,
        padding: 20,
    },
    title: {
        color: '#fff',
        fontSize: 18,
        marginBottom: 20,
    },
    btn: {
        backgroundColor: '#ffb347',
        padding: 12,
        borderRadius: 10,
        marginTop: 20,
        alignItems: 'center',
    },
    cancel: {
        backgroundColor: '#777',
    },
    btnText: {
        color: '#1e1e2f',
        fontWeight: 'bold',
    },
});
