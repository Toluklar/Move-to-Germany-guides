Add-Type -AssemblyName System.Drawing
$bmp = New-Object System.Drawing.Bitmap 1200,630
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
$g.Clear([System.Drawing.Color]::FromArgb(255,248,250,252))
$brand = [System.Drawing.Color]::FromArgb(255,15,23,42)
$accent = [System.Drawing.Color]::FromArgb(255,37,99,235)
$gold = [System.Drawing.Color]::FromArgb(255,255,204,0)
$red = [System.Drawing.Color]::FromArgb(255,221,0,0)
$black = [System.Drawing.Color]::FromArgb(255,30,30,30)
$g.FillRectangle((New-Object System.Drawing.SolidBrush $black),0,0,1200,10)
$g.FillRectangle((New-Object System.Drawing.SolidBrush $red),0,10,1200,10)
$g.FillRectangle((New-Object System.Drawing.SolidBrush $gold),0,20,1200,10)
$fontTitle = New-Object System.Drawing.Font('Arial',64,[System.Drawing.FontStyle]::Bold)
$fontSub = New-Object System.Drawing.Font('Arial',28,[System.Drawing.FontStyle]::Regular)
$fontSmall = New-Object System.Drawing.Font('Arial',22,[System.Drawing.FontStyle]::Regular)
$fontBadge = New-Object System.Drawing.Font('Arial',18,[System.Drawing.FontStyle]::Bold)
$g.DrawString('Germany Move Guides',$fontTitle,(New-Object System.Drawing.SolidBrush $brand),80,210)
$g.DrawString('Study  •  Ausbildung  •  Au Pair  •  Language Course',$fontSub,(New-Object System.Drawing.SolidBrush $accent),84,330)
$g.DrawString('Practical, trustworthy guides for non-EU nationals moving to Germany',$fontSmall,(New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(255,71,85,105))),84,400)
$pen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255,203,213,225),2)
$g.DrawRectangle($pen,60,160,1080,360)
# small badge
$badgeBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255,239,246,255))
$g.FillRectangle($badgeBrush,80,150,220,44)
$g.DrawRectangle((New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255,147,197,253),1)),80,150,220,44)
$g.DrawString('GERMANYMOVEGUIDES',$fontBadge,(New-Object System.Drawing.SolidBrush $accent),92,160)
$g.Dispose()
$bmp.Save('C:\Users\Admin\move-to-germany-guides\public\og-default.png',[System.Drawing.Imaging.ImageFormat]::Png)
$bmp.Dispose()
Write-Output 'ok'
