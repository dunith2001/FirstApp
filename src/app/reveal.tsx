import {router} from "expo-router";
import {Button,Image,Text,View,StyleSheet} from "react-native";

export default function RevealScreen(){
    return(
        <View style={styles.container}>
            <Text style={styles.headerText}>HERE IS YOUR FORTUNE</Text>
            <Image source={{uri: 'https://encryptedtbn0.gstatic.com/images?q=tbn:ANd9GcQarJlqCxZ8swcgkDNWHV82hEdGeyVkoDS6xdYgr7oRAi_RYuhU5kWKr8&s=10'}} style={styles.image} />
            <View style={styles.fortuneBox}>
            <Text style={styles.fortuneText}>
                You will have a great day!
            </Text>
            </View>
            <Button title="Back to Home" onPress={() => router.back()} />
        </View>
    );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 15,
    backgroundColor: '#e0f7fa',
  },

  headerText: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#0335fb',
  },

  image: {
    width: 250,
    height: 250,
    borderRadius: 150,
    marginBottom: 40,
    marginTop: 10,
  },

  fortuneBox: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#f9052e',
    marginBottom: 30,
  },

  fortuneText: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#00838f',
    fontStyle: 'italic',
  },
});