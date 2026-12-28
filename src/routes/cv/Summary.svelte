<script>
  import { profile } from "#lib/models/profile";
</script>

<div class="summary-section">
  <h3>Professional Summary</h3>
  <div class="summary-content">
    {#each profile.summary as paragraph}
      <p>{paragraph}</p>
    {/each}
  </div>
</div>

<style>
  .summary-section {
    width: 100%;
  }
  
  h3 {
    margin-top: 0;
    margin-bottom: 1rem;
    color: var(--color-theme-1);
    font-size: 1.2rem;
    border-bottom: 1px solid var(--color-border);
    padding-bottom: 0.5rem;
  }
  
  .summary-content {
    line-height: 1.6;
  }
  
  .summary-content p {
    margin-bottom: 1rem;
    color: var(--color-text);
    font-size: 1rem;
  }
  
  .summary-content p:last-child {
    margin-bottom: 0;
  }
</style>
