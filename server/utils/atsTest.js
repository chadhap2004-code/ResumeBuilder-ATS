const natural = require("natural");
const TfIdf = natural.TfIdf;

const tfidf = new TfIdf();

tfidf.addDocument("I am a software engineer skilled in React and Node.js");
tfidf.addDocument("Looking for a software engineer with React and Node.js experience");

const doc0terms = tfidf.listTerms(0).map(item => {
    return item.term;
})

const doc1terms = tfidf.listTerms(1).map(item => {
    return item.term;
})

const allterms = [...doc0terms , ...doc1terms];

const uniqueterms = [...new Set(allterms)];

console.log(uniqueterms);

const vector0 = uniqueterms.map(term => tfidf.tfidf(term , 0));
const vector1 = uniqueterms.map(term => tfidf.tfidf(term , 1));

console.log("Vector 0:" , vector0);
console.log("vector 1:" , vector1);

function cosineSimilarity(vec1  , vec2){
    let dotProduct = 0;
    let magnitude1 = 0;
    let magnitude2 = 0;

    for(let i=0;i< vec1.length;i++){
        dotProduct += vec1[i] * vec2[i];
        magnitude1 += vec1[i]*vec1[i];
        magnitude2 += vec2[i]*vec2[i]; 
    }

    magnitude1 = Math.sqrt(magnitude1);
    magnitude2 = Math.sqrt(magnitude2);

    return dotProduct/(magnitude1 * magnitude2);
}

const similarity = cosineSimilarity(vector0 , vector1);
console.log("Cosine Similarity : " , similarity);
console.log("ATS Score: " , (similarity *100).toFixed(2) + "%");