// grupo
//maria n°19
//malu n°20



import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";
export default function CartaoDeVisita() {
return (
<View style={styles.container}>
<View style={styles.container2}>
{/* Foto */}
<Image source={{ uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTT_5OJzXAdsy8TRyleP1F1KdZr31ipyVcQ7w&s" }} style={styles.foto} />
{/* Nome e profissão */}
<Text style={styles.nome}>Chris Evans</Text>
<Text style={styles.profissao}>Ator</Text>
{/* Divisor */}
<View style={styles.divisor} />
{/* Contato */}
<Text style={styles.contato}>(11) 9992-1962</Text>
<Text style={styles.contato}>Chris.Evans.com</Text>
<Text style={styles.contato}>Boston – Massachusetts</Text>
{/* Divisor */}
<View style={styles.divisor} />
{/* Sobre mim */}
<Text style={styles.sobreTitulo}>Eu sou o Chris Evans</Text>
<Text style={styles.sobreTexto}>
Meu nome é Chris Evans sou conhecido como {"\n"}
Capitão america, por eu atuar no mundo marvel{"\n"}
tenho 22 anos, tenho uma filha que se chama alma grace{"\n"}

</Text>
</View>
</View>
);
}
const styles = StyleSheet.create({
container: { flex:1, alignItems:"center", padding:30, 
backgroundColor:"#3794e0" },
container2: { flex:1, width:1000, alignItems:"center", height:700, padding: 30, borderRadius: 20, backgroundColor:"#e71313" },
foto: { width:140, height:140, borderRadius:50, marginBottom:16 },
nome: { fontSize:24, fontWeight:"bold", color: "#ffffff", },
profissao: { fontSize:14, color:"#ffffff", marginBottom:16 },
divisor: { width:"80%", height:1, backgroundColor:"#ffffff", marginVertical:16 },
contato: { fontSize:14, marginBottom:6, color: "#ffffff", },
sobreTitulo: { fontSize:24, fontWeight:"bold", color: "#ffffff", },
sobreTexto: { fontSize:18, alignItems:"center", color: "#ffffff", },
// ... adicione seus próprios estilos
});