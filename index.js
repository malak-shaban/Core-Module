// 1
const path = require("path");
console.log({File: __filename ,Dir:  __dirname })
//////////////////////////////////////////////////////////////////////////////
//2
console.log(path.basename(__filename));
//////////////////////////////////////////////////////////////////////////////
//3
function buildPath(obj) {
    return path.join(obj.dir, obj.name + obj.ext);
}
console.log(
    buildPath({
        dir: "/folder",
        name: "app",
        ext: ".js"
    })
);
//////////////////////////////////////////////////////////////////////////////
//4
function extension(x){
    return path.extname(x);
}
console.log(extension(__filename));
//////////////////////////////////////////////////////////////////////////////
//5
function parsePath(filePath) {
    const parsed = path.parse(filePath);
    return {
        Name: parsed.name,
        Ext: parsed.ext
    };
}
console.log(parsePath(__filename));
//////////////////////////////////////////////////////////////////////////////
//6
function isAbs(A){
    return path.isAbsolute(A)
}
console.log(isAbs(__filename));
console.log(isAbs("Ass2"));
//////////////////////////////////////////////////////////////////////////////
//7
function joinSegments(...segments) {
    return path.join(...segments);
}
console.log(joinSegments("src", "components", "App.js"));
//////////////////////////////////////////////////////////////////////////////
//8
// 8
function resolvePath(A) {
    return path.resolve(A);
}
console.log(resolvePath("./index.js"));
//////////////////////////////////////////////////////////////////////////////
//9
function joinTwoPaths(A, B) {
    return path.join(A, B);
}
console.log(joinTwoPaths("/folder1", "folder2/file.txt"));
//////////////////////////////////////////////////////////////////////////////
//10
const fs = require("fs");
function deleteFile(A) {
    fs.unlink(A, (err) => {
        if (err) {
            console.log(err.message);
        } else {
            console.log(`${path.basename(A)} is deleted.`);
        }
    });
}
//////////////////////////////////////////////////////////////////////////////
//11
function createFolder(A) {
    try {
        fs.mkdirSync(A);
        console.log("Success");
    } catch (err) {
        console.log(err.message);
    }
}
//////////////////////////////////////////////////////////////////////////////
//12
const EventEmitter = require("events");
const emitter = new EventEmitter();
emitter.on("start", () => {
    console.log("Welcome event triggered!");
});
emitter.emit("start");
//////////////////////////////////////////////////////////////////////////////
//13
emitter.on("login", (username) => {
    console.log(`User logged in: ${username}`);
});
emitter.emit("login", "Ahmed");
//////////////////////////////////////////////////////////////////////////////
//14
function readFile(A) {
    try {
        const data = fs.readFileSync(A, "utf8");
        console.log(data);
    } catch (err) {
        console.log(err.message);
    }
}
readFile("./notes.txt");
//////////////////////////////////////////////////////////////////////////////
//15
function writeFile(A, B) {
    fs.writeFile(A, B, "utf8", (err) => {
        if (err) {
            console.log(err.message);
        } else {
            console.log("File written successfully");
        }
    });
}
writeFile("./async.txt", "Async save");
//////////////////////////////////////////////////////////////////////////////
//16
function checkExists(A) {
    return fs.existsSync(A);
}
console.log(checkExists("./notes.txt"));
//////////////////////////////////////////////////////////////////////////////
//17
const os = require("os");
function systemInfo() {
    return {
        Platform: os.platform(),
        Arch: os.arch()
    };
}
console.log(systemInfo());
//////////////////////////////////////////////////////////////////////////////
//18
function readChunks(A) {
    const readable = fs.createReadStream(A, {
        encoding: "utf8"
    });

    readable.on("data", (chunk) => {
        console.log(chunk);
    });
}
readChunks("./big.txt");
//////////////////////////////////////////////////////////////////////////////
//19
function copyFile(A, B) {
    const readable = fs.createReadStream(A);
    const writable = fs.createWriteStream(B);
    readable.on("data", (chunk) => {
        writable.write(chunk);
    });
    readable.on("end", () => {
        writable.end();
        console.log("File copied using streams");
    });
    readable.on("error", (err) => {
        console.log(err.message);
    });
}
copyFile("./source.txt", "./dest.txt");
//////////////////////////////////////////////////////////////////////////////
//20
const zlib = require("zlib");
const { pipeline } = require("stream");
function compressFile(A, B) {
    const readable = fs.createReadStream(A);
    const writable = fs.createWriteStream(B);
    const gzip = zlib.createGzip();
    pipeline(
        readable,
        gzip,
        writable,
        (err) => {
            if (err) {
                console.log(err.message);
            } else {
                console.log("File compressed successfully");
            }
        }
    );
}
compressFile("./data.txt", "./data.txt.gz");