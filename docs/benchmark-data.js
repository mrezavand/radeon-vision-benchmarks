window.benchmarkData = [
    {
        "id":  "rfdetr-small",
        "task":  "detection",
        "size":  512,
        "p50":  2.40,
        "p95":  2.42,
        "throughput":  0.42,
        "memory":  1.20,
        "checkpoint":  "https://repo.roboflow.com/rfdetr/small_coco/checkpoint_best_regular.pth",
        "digest":  "fb37061c1af7bace359c91b723a8d5c1"
    },
    {
        "id":  "rfdetr-medium",
        "task":  "detection",
        "size":  576,
        "p50":  2.98,
        "p95":  3.01,
        "throughput":  0.34,
        "memory":  1.29,
        "checkpoint":  "https://repo.roboflow.com/rfdetr/medium_coco/checkpoint_best_regular.pth",
        "digest":  "7223f764a87b863f02eb8d52bf0ce2ee"
    },
    {
        "id":  "rfdetr-large",
        "task":  "detection",
        "size":  704,
        "p50":  4.57,
        "p95":  4.62,
        "throughput":  0.22,
        "memory":  1.43,
        "checkpoint":  "https://repo.roboflow.com/rfdetr/rf-detr-large-2026.pth",
        "digest":  "5cb72153541cbcb9aa6efa26222acc75"
    },
    {
        "id":  "dfine-s",
        "task":  "detection",
        "size":  640,
        "p50":  1.00,
        "p95":  1.00,
        "throughput":  1.00,
        "memory":  1.27,
        "checkpoint":  "https://huggingface.co/ustc-community/dfine-small-coco/tree/f79e65b5fbb33ceb9d3ebba042955d7410c608f8"
    },
    {
        "id":  "dfine-m",
        "task":  "detection",
        "size":  640,
        "p50":  1.44,
        "p95":  1.44,
        "throughput":  0.69,
        "memory":  1.51,
        "checkpoint":  "https://huggingface.co/ustc-community/dfine-medium-coco/tree/4ab9f5e466432f4fcf9a9a023da6aa5ecc9c9829"
    },
    {
        "id":  "dfine-l",
        "task":  "detection",
        "size":  640,
        "p50":  1.96,
        "p95":  1.96,
        "throughput":  0.51,
        "memory":  1.80,
        "checkpoint":  "https://huggingface.co/ustc-community/dfine-large-coco/tree/aa8f8211545e4cff5adf52ea512f9ac74a9824ec"
    },
    {
        "id":  "deimv2-s",
        "task":  "detection",
        "size":  640,
        "p50":  2.06,
        "p95":  2.07,
        "throughput":  0.48,
        "memory":  1,
        "checkpoint":  "https://huggingface.co/Intellindust/DEIMv2_DINOv3_S_COCO/tree/cf0540f3f319bb8ecbe132624358a35a7beb86d5"
    },
    {
        "id":  "deimv2-m",
        "task":  "detection",
        "size":  640,
        "p50":  3.02,
        "p95":  3.04,
        "throughput":  0.33,
        "memory":  1.27,
        "checkpoint":  "https://huggingface.co/Intellindust/DEIMv2_DINOv3_M_COCO/tree/c5db2fc6f4d9e59635cfc2effaf097bc9a293beb"
    },
    {
        "id":  "deimv2-l",
        "task":  "detection",
        "size":  640,
        "p50":  4.86,
        "p95":  4.87,
        "throughput":  0.21,
        "memory":  1.51,
        "checkpoint":  "https://huggingface.co/Intellindust/DEIMv2_DINOv3_L_COCO/tree/6ce90ce18c14271c8ce145c35626d9a6544f881b"
    },
    {
        "id":  "dinov3-vits16",
        "task":  "embedding",
        "size":  256,
        "p50":  1.00,
        "p95":  1.00,
        "throughput":  1.00,
        "memory":  1,
        "checkpoint":  "https://huggingface.co/timm/vit_small_patch16_dinov3.lvd1689m/tree/3bf4720a82ec2066db88137180ff1f83a675cef0"
    },
    {
        "id":  "dinov3-vits16-plus",
        "task":  "embedding",
        "size":  256,
        "p50":  1.19,
        "p95":  1.19,
        "throughput":  0.84,
        "memory":  1.20,
        "checkpoint":  "https://huggingface.co/timm/vit_small_plus_patch16_dinov3.lvd1689m/tree/c35074f0e1a65242948168c9358ce26705c4deb2"
    },
    {
        "id":  "dinov3-vitb16",
        "task":  "embedding",
        "size":  256,
        "p50":  2.88,
        "p95":  2.64,
        "throughput":  0.35,
        "memory":  2.51,
        "checkpoint":  "https://huggingface.co/timm/vit_base_patch16_dinov3.lvd1689m/tree/c6a5fb7d12bbd3cf3b0079253141c3332aaed7da"
    },
    {
        "id":  "eva02-tiny",
        "task":  "classification",
        "size":  336,
        "p50":  1.00,
        "p95":  1.00,
        "throughput":  1.00,
        "memory":  1,
        "checkpoint":  "https://huggingface.co/timm/eva02_tiny_patch14_336.mim_in22k_ft_in1k/tree/708125661e18afc17a94c9a8f0aed0c8adc5a8fc"
    },
    {
        "id":  "eva02-small",
        "task":  "classification",
        "size":  336,
        "p50":  2.27,
        "p95":  2.29,
        "throughput":  0.44,
        "memory":  1.65,
        "checkpoint":  "https://huggingface.co/timm/eva02_small_patch14_336.mim_in22k_ft_in1k/tree/1ce1c2322901df07ebee4e1c28e81dee546e919b"
    },
    {
        "id":  "eva02-base",
        "task":  "classification",
        "size":  448,
        "p50":  13.34,
        "p95":  13.44,
        "throughput":  0.07,
        "memory":  4.31,
        "checkpoint":  "https://huggingface.co/timm/eva02_base_patch14_448.mim_in22k_ft_in1k/tree/0e41c6e47b0cdbba66312c11f4aab264150484c4"
    },
    {
        "id":  "swinv2-t",
        "task":  "classification",
        "size":  256,
        "p50":  1.33,
        "p95":  1.33,
        "throughput":  0.75,
        "memory":  1.96,
        "checkpoint":  "https://huggingface.co/timm/swinv2_tiny_window8_256.ms_in1k/tree/9fc48f948b7a735e67e0a06a9fd5a57d9f5b26e2"
    },
    {
        "id":  "swinv2-s",
        "task":  "classification",
        "size":  256,
        "p50":  2.50,
        "p95":  2.50,
        "throughput":  0.40,
        "memory":  2.74,
        "checkpoint":  "https://huggingface.co/timm/swinv2_small_window8_256.ms_in1k/tree/db3a0c7e5d97487e7e874c943838569b84fe8e54"
    },
    {
        "id":  "swinv2-b",
        "task":  "classification",
        "size":  256,
        "p50":  3.75,
        "p95":  3.75,
        "throughput":  0.27,
        "memory":  4.21,
        "checkpoint":  "https://huggingface.co/timm/swinv2_base_window8_256.ms_in1k/tree/62a4492913c5c64d5b14c9b10c7fd947be4f5a43"
    }
];
