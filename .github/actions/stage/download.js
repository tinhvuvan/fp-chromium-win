import { DefaultArtifactClient } from '@actions/artifact';

// Runs in a separate process so file handles leaked by failed download retries
// in @actions/artifact are released before the downloaded archive is extracted.
// Optional 3rd/4th args: an earlier run id + "owner/repo" to resume from that
// run's artifact (needs RESUME_TOKEN with actions:read).
async function run() {
    const [artifactName, path, runId, repo] = process.argv.slice(2);
    const artifact = new DefaultArtifactClient();
    let findBy;
    if (runId) {
        const [repositoryOwner, repositoryName] = repo.split('/');
        findBy = {token: process.env.RESUME_TOKEN, workflowRunId: Number(runId), repositoryOwner, repositoryName};
    }
    const artifactInfo = await artifact.getArtifact(artifactName, findBy ? {findBy} : undefined);
    await artifact.downloadArtifact(artifactInfo.artifact.id, findBy ? {path, findBy} : {path});
}

run().catch(err => {
    console.error(err);
    process.exit(1);
});
