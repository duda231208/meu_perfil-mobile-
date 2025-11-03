import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View, Image, ActivityIndicator, ScrollView } from "react-native";

export default function App() {
    
    const [perfil, setPerfil] = useState(null);
    const [endereço, setEndereço] = useState(null);
    const [escolaridade, setEscolaridade] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
       
        fetch("http://192.168.1.122:3000/perfil") 
            .then((res) => res.json())
            .then((json) => {
                setPerfil(json);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Erro na busca de dados:", err); 
                setLoading(false);
            });
    }, []);

    useEffect(() => {
       
        fetch("http://192.168.1.122:3000/endereço") 
            .then((res) => res.json())
            .then((json) => {
                setEndereço(json);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Erro na busca de dados:", err); 
                setLoading(false);
            });
    }, []);

    useEffect(() => {
       
        fetch("http:92.168.1.122:3000/escolaridade") 
            .then((res) => res.json())
            .then((json) => {
                setEscolaridade(json);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Erro na busca de dados:", err); 
                setLoading(false);
            });
    }, []);

    if (loading) {
       
        return (
            <View style={styles.container}>
                <ActivityIndicator size="large" color="#000ff" />
                <Text>Carregando...</Text>
            </View>
        );
    }
    
   
    if (!perfil) {
        return (
            <View style={styles.container}>
                <Text>Erro ao carregar dados</Text>
            </View>
        );
    }

 
    //const { perfil, endereço, escolaridade } = dadosCompletos;

    return (
        <ScrollView contentContainerStyle={styles.container}>
       
            <Image source={{ uri: perfil.imagem }} style={styles.imagem} />
            <Text style={styles.titulo}> Perfil</Text>
            <Text style={styles.texto}>Nome: {perfil.nome}</Text>
            <Text style={styles.texto}>Idade: {perfil.idade} anos</Text>

        <Text style={styles.titulo}> Endereço</Text>
        <Text style={styles.texto}>Rua: {endereço.rua}</Text>
        <Text style={styles.texto}>Bairro: {endereço.bairro}</Text>
        <Text style={styles.texto}>Cidade: {endereço.cidade}</Text>

        <Text style={styles.titulo}> Escolaridade</Text>
        <Text style={styles.texto}>Escola: {escolaridade.escola}</Text>
        <Text style={styles.texto}>Ano Letivo: {escolaridade.ano_letivo}</Text>



        </ScrollView>
    );
}


const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
        backgroundColor: "#f5f5f5",
    },
    titulo: {
        fontSize: 22,
        fontWeight: "bold",
        marginTop: 20,
        marginBottom: 10,
        width: "70%",
    },
    texto: {
        fontSize: 18,
        marginBottom: 5,
        textAlign: "left", 
        width: "70%",
    },
    imagem: {
        width: 120,
        height: 120,
        borderRadius: 60,
        marginBottom: 10,
    },
});

