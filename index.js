//proses import depedencies
import express from 'express';
import cors from 'cors';
import multer from 'multer'; 
import { GoogleGenAI } from '@google/genai';

import 'dotenv/config';

//mulai persiapan project

//inisialisasi express

const app = express();
const ai = new GoogleGenAI({}); 

// inisialisasi middleware

app.use(cors());
//app.use(multer());
app.use(express.json());

// 3. inisialisasi endpoint
// HTTP methods: get, post, put, delete, patch
// get.() mengambil data atau search data
// post.() menaruh data baru 
// put.() menimpa data yang sudah ada di server
// delete.() menghapus data di server
// patch.() menambal mengupdate data di server

//endpoint POST /chat
app.post(
    '/chat', //https://localhost:[port]/chat
    async (req, res) => {
        const { body } = req;
        const { prompt } = body;

        //guard clause -- satpam
    if(!prompt || typeof prompt !== 'string') {
        res.status(400).json({
            message: "prompt diisi string ",
            data: null,
            success: false
        });
        return;
    } 
 
try {
    const aiResponse = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [
            { 
                parts: [
                    {text : prompt } 
                ]
            }
        ]
    });

    res.status(200).json({
        success: true,
        data: aiResponse.text,
        message: 'Berhasil ditanggapi oleh GeminiAI',
    });

    } catch (e) {
        console.log(e);
        res.status(500).json({
            success: false,
            data: null,
            message: e.message ||'Ada yang salah nih!',
    })
}
    }
);


//entry point
app.listen(3000,()=>{
    console.log('Server jalan di port 3000');
});