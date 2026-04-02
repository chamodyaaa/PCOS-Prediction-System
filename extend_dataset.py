import pandas as pd
import numpy as np

# Load existing dataset
df = pd.read_csv('pcos_dataset.csv')

# Add new symptom columns with realistic binary values (0/1)
np.random.seed(42)

df['Acne'] = np.random.choice([0, 1], size=len(df), p=[0.4, 0.6])
df['Hair_Growth'] = np.random.choice([0, 1], size=len(df), p=[0.35, 0.65])
df['Weight_Gain'] = np.random.choice([0, 1], size=len(df), p=[0.3, 0.7])

# Save updated dataset
df.to_csv('pcos_dataset.csv', index=False)

print("Dataset extended successfully!")
print(f"Shape: {df.shape}")
print(f"Columns: {list(df.columns)}")
print("\nFirst 5 rows:")
print(df.head())
