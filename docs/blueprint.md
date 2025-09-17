# **App Name**: OceanInsights

## Core Features:

- Data Harmonization: Automatically match species names in 'fisheries_data', 'otolith_data', and 'molecular_data' to the corresponding 'species_id' in 'taxonomy_data'.
- Location-Based Queries: Allow users to query all data types (oceanographic, fisheries, etc.) within a specified geographic area, returning a unified dataset for that region.
- Temporal Data Visualization: Display oceanographic and fisheries data trends over time through interactive charts and graphs.
- eDNA Barcode Matching: AI tool which compares uploaded eDNA sequences from 'molecular_data' against a reference database and return potential species matches with confidence scores.
- AI Species ID: Enable users to upload images of otoliths and other fish parts; use AI to suggest matching Species IDs using data in the Taxonomy Collection
- User Roles & Permissions: Implement role-based access control to restrict data access and modification based on user roles (scientist, policymaker, conservationist, admin).
- Integrated Analytics Dashboard: Display results from pre-calculated or on-demand analytics (correlations, predictions, anomaly detection) within a unified dashboard view. Allow the user to pass in any arbitrary filters to create those dashboards.

## Style Guidelines:

- Primary color: Deep Ocean Blue (#2979FF) to represent the ocean's depth and vastness.
- Background color: Light, desaturated blue (#E3F2FD), offering a calm and clean backdrop.
- Accent color: Seafoam Green (#64DD17) to highlight important data points and interactive elements, providing a fresh and vibrant contrast.
- Body and headline font: 'Inter', a grotesque-style sans-serif known for its modern and neutral appearance suitable for various content types.
- Use simple, clear icons in a monochromatic style (variations of the primary color) to represent data types and analytical functions.
- Employ a card-based layout to present data insights and analytics results in a structured and easily digestible format.
- Use subtle transitions and animations for loading data and updating charts to enhance the user experience without being distracting.