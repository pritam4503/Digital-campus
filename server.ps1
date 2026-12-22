$root = $PSScriptRoot
$listener = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Any, 8080)

try {
    $listener.Start()
    Write-Output "SERVING 8080"

    while ($true) {
        $client = $listener.AcceptTcpClient()

        try {
            $stream = $client.GetStream()
            $reader = New-Object System.IO.StreamReader($stream, [Text.Encoding]::ASCII, $false, 1024, $true)
            $requestLine = $reader.ReadLine()

            if (-not $requestLine) {
                continue
            }

            $target = $requestLine.Split(' ')[1]
            $path = $target.Split('?')[0]
            if ($path -eq '/') {
                $path = '/index.html'
            }

            $relativePath = [Uri]::UnescapeDataString($path.TrimStart('/')).Replace('/', '\')
            $file = Join-Path $root $relativePath

            if (-not (Test-Path -LiteralPath $file -PathType Leaf)) {
                $body = [Text.Encoding]::UTF8.GetBytes("Not Found")
                $header = "HTTP/1.1 404 Not Found`r`nContent-Type: text/plain; charset=utf-8`r`nContent-Length: $($body.Length)`r`nConnection: close`r`n`r`n"
            }
            else {
                $body = [IO.File]::ReadAllBytes($file)
                $extension = [IO.Path]::GetExtension($file).ToLowerInvariant()
                $mimeTypes = @{
                    '.html' = 'text/html; charset=utf-8'
                    '.css' = 'text/css; charset=utf-8'
                    '.js' = 'application/javascript; charset=utf-8'
                    '.json' = 'application/json'
                    '.png' = 'image/png'
                    '.jpg' = 'image/jpeg'
                    '.jpeg' = 'image/jpeg'
                    '.webp' = 'image/webp'
                    '.avif' = 'image/avif'
                    '.svg' = 'image/svg+xml'
                }
                $mimeType = $mimeTypes[$extension]
                if (-not $mimeType) {
                    $mimeType = 'application/octet-stream'
                }
                $header = "HTTP/1.1 200 OK`r`nContent-Type: $mimeType`r`nContent-Length: $($body.Length)`r`nCache-Control: no-cache`r`nConnection: close`r`n`r`n"
            }

            $headerBytes = [Text.Encoding]::ASCII.GetBytes($header)
            $stream.Write($headerBytes, 0, $headerBytes.Length)
            $stream.Write($body, 0, $body.Length)
            $stream.Flush()
        }
        catch {
        }
        finally {
            $client.Close()
        }
    }
}
finally {
    $listener.Stop()
}
