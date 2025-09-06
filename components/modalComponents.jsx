import React, { useState } from "react";
import { View, Text, Modal, Button, TouchableOpacity } from "react-native-web";
import styles from "./styles";
export default function ModalComponent(){
    const [visivel, setVisivel] = useState(false);
    return(
        <View style={styles.container}>
            <button title="Modal" onPress={() => setVisivel(true)}/>
            <Modal visible={visivel} transparent animationType="slide">
                <View style={styles.modalba}
            </Modal>
        </View>
    )
}