// converter.js

const MB = 1024 * 1024
const MAX_FILE = 100 * MB
const MAX_STRING = 1e9

/* ------------------------------------------------ */
/* File Reader */
/* ------------------------------------------------ */

export async function readFileAsBuffer(file){

try{

return await new Promise((resolve,reject)=>{

const reader=new FileReader()

reader.onload=()=>{

console.log("File read success:",file.name,file.size)
resolve(reader.result)

}

reader.onerror=err=>{

console.error("FileReader error:",err)
reject(reader.error)

}

reader.readAsArrayBuffer(file)

})

}catch(err){

console.error("readFileAsBuffer failed:",err)
throw err

}

}

/* ------------------------------------------------ */
/* Encoding Detection */
/* ------------------------------------------------ */

export function detectEncoding(str){

try{

let cleaned=str.replace(/\s+/g,"")

console.log("Detecting encoding. Length:",cleaned.length)

if(/^[0-9a-fA-F]+$/.test(cleaned) && cleaned.length%2===0){

console.log("Detected Base16")
return "Base16"

}

if(/^[A-Z2-7]+=*$/i.test(cleaned)){

console.log("Detected Base32")
return "Base32"

}

if(/^[A-Za-z0-9+/=]+$/.test(cleaned)){

console.log("Detected Base64")
return "Base64"

}

if(/^[\x21-\x75z\s]+$/.test(cleaned)){

console.log("Detected Ascii85")
return "Ascii85"

}

console.warn("Encoding detection failed")

return null

}catch(err){

console.error("Encoding detection error:",err)
return null

}

}

/* ------------------------------------------------ */
/* Base64 */
/* ------------------------------------------------ */

async function encodeBase64(buffer){

try{

const bytes=new Uint8Array(buffer)

let binary=""
const chunk=0x8000

for(let i=0;i<bytes.length;i+=chunk){

binary+=String.fromCharCode.apply(
null,
bytes.subarray(i,i+chunk)
)

}

return btoa(binary)

}catch(err){

console.error("Base64 encode error:",err)
throw err

}

}

async function decodeBase64(str){

try{

let cleaned=str.replace(/\s+/g,"").trim()

if(cleaned.length%4!==0)
cleaned+="=".repeat(4-cleaned.length%4)

const CHUNK=1024*1024-(1024*1024%4)

let arrays=[]

for(let i=0;i<cleaned.length;i+=CHUNK){

const slice=cleaned.slice(i,i+CHUNK)

const binary=atob(slice)

const bytes=new Uint8Array(binary.length)

for(let j=0;j<binary.length;j++){

bytes[j]=binary.charCodeAt(j)

}

arrays.push(bytes)

}

let total=arrays.reduce((s,a)=>s+a.length,0)

const result=new Uint8Array(total)

let offset=0

for(const arr of arrays){

result.set(arr,offset)
offset+=arr.length

}

return result.buffer

}catch(err){

console.error("Base64 decode error:",err)
throw err

}

}

/* ------------------------------------------------ */
/* Base16 */
/* ------------------------------------------------ */

function encodeBase16(buffer){

try{

const bytes=new Uint8Array(buffer)

let hex=""

for(const b of bytes)
hex+=b.toString(16).padStart(2,"0")

return hex

}catch(err){

console.error("Base16 encode error:",err)
throw err

}

}

function decodeBase16(str){

try{

let cleaned=str.replace(/\s+/g,"").toLowerCase()

if(cleaned.length%2!==0)
throw new Error("Invalid hex length")

const bytes=new Uint8Array(cleaned.length/2)

for(let i=0;i<cleaned.length;i+=2)
bytes[i/2]=parseInt(cleaned.substr(i,2),16)

return bytes.buffer

}catch(err){

console.error("Base16 decode error:",err)
throw err

}

}

/* ------------------------------------------------ */
/* Base32 */
/* ------------------------------------------------ */

const BASE32_ALPHABET="ABCDEFGHIJKLMNOPQRSTUVWXYZ234567"

function encodeBase32(buffer){

try{

const bytes=new Uint8Array(buffer)

let bits=0
let value=0
let output=""

for(const b of bytes){

value=(value<<8)|b
bits+=8

while(bits>=5){

output+=BASE32_ALPHABET[(value>>>(bits-5))&31]
bits-=5

}

}

if(bits>0)
output+=BASE32_ALPHABET[(value<<(5-bits))&31]

return output

}catch(err){

console.error("Base32 encode error:",err)
throw err

}

}

function decodeBase32(str){

try{

let cleaned=str.replace(/\s+/g,"").toUpperCase()

let bits=0
let value=0
let index=0

const output=new Uint8Array(Math.floor(cleaned.length*5/8))

for(const char of cleaned){

const idx=BASE32_ALPHABET.indexOf(char)

if(idx===-1)
throw new Error("Invalid Base32 character")

value=(value<<5)|idx
bits+=5

if(bits>=8){

output[index++]=(value>>>(bits-8))&255
bits-=8

}

}

return output.slice(0,index).buffer

}catch(err){

console.error("Base32 decode error:",err)
throw err

}

}

/* ------------------------------------------------ */
/* Ascii85 */
/* ------------------------------------------------ */

function encodeAscii85(buffer){

try{

const bytes=new Uint8Array(buffer)

let result=""
let tuple=0
let count=0

for(const b of bytes){

tuple=(tuple<<8)|b
count++

if(count===4){

if(tuple===0){

result+="z"

}else{

let block=""

for(let i=0;i<5;i++){

block=String.fromCharCode((tuple%85)+33)+block
tuple=Math.floor(tuple/85)

}

result+=block

}

tuple=0
count=0

}

}

return result

}catch(err){

console.error("Ascii85 encode error:",err)
throw err

}

}

function decodeAscii85(str){

try{

let cleaned=str.replace(/\s+/g,"")

let bytes=[]
let tuple=0
let count=0

for(const c of cleaned){

if(c==="z"){

bytes.push(0,0,0,0)
continue

}

const val=c.charCodeAt(0)-33

if(val<0||val>84)
throw new Error("Invalid Ascii85 char")

tuple=tuple*85+val
count++

if(count===5){

bytes.push(
(tuple>>24)&255,
(tuple>>16)&255,
(tuple>>8)&255,
tuple&255
)

tuple=0
count=0

}

}

return new Uint8Array(bytes).buffer

}catch(err){

console.error("Ascii85 decode error:",err)
throw err

}

}

/* ------------------------------------------------ */
/* Registry */
/* ------------------------------------------------ */

export const converters={

Base64:{encode:encodeBase64,decode:decodeBase64},
Base32:{encode:encodeBase32,decode:decodeBase32},
Base16:{encode:encodeBase16,decode:decodeBase16},
Ascii85:{encode:encodeAscii85,decode:decodeAscii85}

}

/* ------------------------------------------------ */
/* Image Helpers */
/* ------------------------------------------------ */

export async function imageToString(file,encoding,onProgress){

try{

if(file.size>MAX_FILE)
throw new Error("File too large")

const buffer=await readFileAsBuffer(file)

onProgress?.(50)

const encoded=await converters[encoding].encode(buffer)

onProgress?.(100)

return encoded

}catch(err){

console.error("imageToString error:",err)
throw err

}

}

export async function stringToImage(str,encoding,mime="image/png",onProgress){

try{

console.log("stringToImage start")

if(str.length>MAX_STRING)
throw new Error("String too long")

let detected=detectEncoding(str)

if(!detected){

console.warn("Detection failed. Falling back to selected:",encoding)
detected=encoding

}

console.log("Using encoding:",detected)

const buffer=await converters[detected].decode(str)

onProgress?.(50)

const blob=new Blob([buffer],{type:mime})
const url=URL.createObjectURL(blob)

onProgress?.(100)

return {url,encoding:detected}

}catch(err){

console.error("stringToImage error:",err)
throw new Error(
"Unable to decode string. The encoding may not match Base64, Base32, Base16 or Ascii85."
)

}

}