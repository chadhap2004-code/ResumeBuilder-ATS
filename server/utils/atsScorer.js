function resumeToText(resume){
    const skillsText = resume.skills.join(" ");

    const experienceText = resume.experience.map(exp => exp.description).join(" ");

    const projectsText = resume.projects.map(proj => proj.description).join(" ");

    return `${skillsText} ${experienceText} ${projectsText}`;
}

function calculateATSScore(resumeText , jdText){
    const natural = require("natural");
    const TfIdf = natural.TfIdf;
    const tfidf = new TfIdf();


    tfidf.addDocument(resumeText);
    tfidf.addDocument(jdText);

    const doc0terms =  tfidf.listTerms(0).map(items => {
        return items.term;
    })

    const doc1terms =  tfidf.listTerms(1).map(items => {
        return items.term;
    }) 
    
    const allterms = [...doc0terms , ...doc1terms];

    const uniqueterms = [...new  Set(allterms) ];

    const vector0 = uniqueterms.map(terms => {
        return tfidf.tfidf(terms , 0);
    })

    const vector1 = uniqueterms.map(terms => {
       return  tfidf.tfidf(terms ,1);
    })

    function cosineSimilarity(vec0 , vec1){
        let dotProduct = 0;
        let magnitude1 = 0;
        let magnitude2 = 0;

        for(let i =0;i<vec0.length;i++){
            dotProduct += vec0[i]*vec1[i];
            magnitude1 += vec0[i]* vec0[i];
            magnitude2 += vec1[i] * vec1[i];

        }

        magnitude1 = Math.sqrt(magnitude1);
        magnitude2 = Math.sqrt(magnitude2);

        return dotProduct / (magnitude1*magnitude2);
    }

    const similarity = cosineSimilarity(vector0 , vector1);
    const atsScore = (similarity * 100).toFixed(2);
    return atsScore;
}

module.exports = {calculateATSScore , resumeToText};